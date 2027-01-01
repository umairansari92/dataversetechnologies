import "server-only";
import { notFound } from "next/navigation";
import { z } from "zod";
import { defaults, inquiryStates, projectStates, textField } from "@/lib/cms";
import { protectedData } from "./guard";
import { mailConfig, cloudConfig, scanConfig } from "../config";

export type Search = Promise<Record<string, string | string[] | undefined>>;
export const pageSize = 12;
const page = z.coerce.number().int().min(1).max(10000).default(1);
const base = z.strictObject({
  q: textField(80).default(""),
  page,
  status: z.string().optional(),
  sort: z.enum(["newest", "oldest"]).default("newest"),
});
function parse<Schema extends z.ZodType>(schema: Schema, input: unknown) {
  const parsed = schema.safeParse(input);
  if (!parsed.success) notFound();
  return parsed.data;
}
const selectLead = { fullName: 1, email: 1, interest: 1, status: 1, createdAt: 1 };
const literal = (value: string) =>
  new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
export async function overview() {
  const { records } = await protectedData("overview");
  const [portfolio, inbox, latest, activity, failures] = await Promise.all([
    records.projects
      .aggregate<{ _id: string; count: number }>([
        { $match: { deletedAt: { $exists: false } } },
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ])
      .toArray(),
    records.leads
      .aggregate<{ _id: string; count: number }>([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ])
      .toArray(),
    records.leads
      .find({}, { projection: selectLead })
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray(),
    records.events
      .find({ action: /^project\./ })
      .sort({ createdAt: -1 })
      .limit(6)
      .toArray(),
    records.deliveries.countDocuments({ status: { $in: ["failed", "uncertain"] } }),
  ]);
  const titles = await records.projects
    .find(
      { _id: { $in: activity.map((event) => event.resourceId) } },
      { projection: { title: 1 } },
    )
    .toArray();
  return {
    portfolio,
    inbox,
    latest,
    activity: activity.map((event) => ({
      ...event,
      title: titles.find((project) => project._id === event.resourceId)?.title,
    })),
    failures,
  };
}
export async function inbox(search: Search) {
  const { records, actorId } = await protectedData("inquiries");
  const params = parse(
    base.omit({ q: true }).extend({
      search: z.uuid().optional(),
      status: z.union([z.enum(inquiryStates), z.literal("")]).default(""),
      delivery: z.enum(["attention", ""]).default(""),
      date: z.union([z.iso.date(), z.literal("")]).default(""),
    }),
    await search,
  );
  const lookup = params.search
    ? await records.searches.findOne({
        _id: params.search,
        actorId,
        expiresAt: { $gt: new Date() },
      })
    : null;
  if (params.search && !lookup)
    return { rows: [], total: 0, params, expired: true, query: "" };
  const query = lookup?.query ?? "";
  const filter = {
    ...(query
      ? { $or: [{ fullName: literal(query) }, { email: literal(query) }] }
      : {}),
    ...(params.status ? { status: params.status } : {}),
    ...(params.date
      ? {
          createdAt: {
            $gte: new Date(params.date),
            $lt: new Date(Date.parse(params.date) + 86400000),
          },
        }
      : {}),
  };
  const direction = params.sort === "oldest" ? 1 : -1;
  if (params.delivery) {
    const data = await records.leads
      .aggregate<{ rows: import("../db/models").Lead[]; count: { total: number }[] }>(
        [
          { $match: filter },
          { $sort: { createdAt: direction, _id: direction } },
          {
            $lookup: {
              from: "notifications",
              localField: "_id",
              foreignField: "_id",
              as: "notification",
            },
          },
          { $match: { "notification.status": { $in: ["failed", "uncertain"] } } },
          {
            $facet: {
              rows: [
                { $skip: (params.page - 1) * pageSize },
                { $limit: pageSize },
                { $project: selectLead },
              ],
              count: [{ $count: "total" }],
            },
          },
        ],
        { maxTimeMS: 3500 },
      )
      .next();
    return {
      rows: data?.rows ?? [],
      total: data?.count[0]?.total ?? 0,
      params,
      query,
      expired: false,
    };
  }
  const [rows, total] = await Promise.all([
    records.leads
      .find(filter, { projection: selectLead, maxTimeMS: 3500 })
      .sort({ createdAt: direction, _id: direction })
      .skip((params.page - 1) * pageSize)
      .limit(pageSize)
      .toArray(),
    records.leads.countDocuments(filter, { maxTimeMS: 3500 }),
  ]);
  return { rows, total, params, query, expired: false };
}
export async function leadDetail(id: string) {
  const { records } = await protectedData("inquiries");
  if (!z.uuid().safeParse(id).success) notFound();
  const [lead, delivery, events] = await Promise.all([
    records.leads.findOne({ _id: id }),
    records.deliveries.findOne({ _id: id }),
    records.events.find({ resourceId: id }).sort({ createdAt: -1 }).limit(50).toArray(),
  ]);
  if (!lead) notFound();
  return { lead, delivery, events };
}
export async function history(search: Search) {
  const { records } = await protectedData("activity");
  const params = parse(z.strictObject({ page }), await search);
  const [rows, total] = await Promise.all([
    records.events
      .find()
      .sort({ createdAt: -1, _id: -1 })
      .skip((params.page - 1) * pageSize)
      .limit(pageSize)
      .toArray(),
    records.events.countDocuments(),
  ]);
  return { params, rows, total };
}
export async function account() {
  const { records, actorId } = await protectedData("security");
  const user = await records.users.findOne(
    { _id: actorId, active: true, role: "owner" },
    { projection: { name: 1, email: 1, lastLoginAt: 1, "passkey.id": 1 } },
  );
  if (!user) notFound();
  return {
    name: user.name,
    email: user.email,
    lastLoginAt: user.lastLoginAt,
    hasKey: !!user.passkey,
  };
}
export async function settings() {
  const { records } = await protectedData("settings");
  const stored = (await records.settings.findOne({ _id: "default" })) ?? defaults;
  function configured(read: () => unknown) {
    try {
      read();
      return true;
    } catch {
      return false;
    }
  }
  return {
    preferences: {
      notifications: stored.notifications,
      featuredLimit: stored.featuredLimit,
    },
    services: [
      ["Email configuration", mailConfig().success],
      ["Cloudinary credentials", configured(cloudConfig)],
      ["Scan configuration", configured(scanConfig)],
    ] as const,
  };
}
export async function projectList(search: Search) {
  const { records } = await protectedData("projects");
  const params = parse(
    base.extend({
      status: z.union([z.enum(projectStates), z.literal("")]).default(""),
      sort: z.enum(["newest", "oldest", "order"]).default("newest"),
    }),
    await search,
  );
  const filter = {
    deletedAt: { $exists: false },
    ...(params.status ? { status: params.status } : {}),
    ...(params.q ? { title: literal(params.q) } : {}),
  };
  const direction = params.sort === "oldest" ? 1 : -1;
  const [rows, total] = await Promise.all([
    records.projects
      .find(filter, { maxTimeMS: 3500 })
      .sort(
        params.sort === "order"
          ? { displayOrder: 1, _id: 1 }
          : { updatedAt: direction, _id: 1 },
      )
      .skip((params.page - 1) * pageSize)
      .limit(pageSize)
      .toArray(),
    records.projects.countDocuments(filter, { maxTimeMS: 3500 }),
  ]);
  return { rows, total, params };
}
