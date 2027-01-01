import "server-only";
import { cache } from "react";
import { hasDatabase } from "../config";
import { tables } from "../db";
import { views } from "./project-views";
import { preferences, defaults } from "@/lib/cms";

const visible = {
  status: "published" as const,
  deletedAt: { $exists: false },
  publishedAt: { $type: "date" as const },
};
export const publishedProject = cache(async (slug: string) => {
  if (!hasDatabase() || !/^[a-z0-9-]{1,96}$/.test(slug)) return null;
  const records = await tables();
  const project = await records.projects.findOne({ ...visible, slug });
  return project ? (await views(records, [project], 1500))[0] : null;
});
export async function publishedProjects(all: boolean, page: number) {
  if (!hasDatabase()) return { selected: [], more: false };
  const records = await tables();
  const settings = await records.settings.findOne({ _id: "default" });
  const limit = all
    ? 12
    : preferences.shape.featuredLimit
        .catch(defaults.featuredLimit)
        .parse(settings?.featuredLimit);
  const projects = await records.projects
    .find({ ...visible, ...(all ? {} : { isFeatured: true }) })
    .sort({ displayOrder: 1, _id: 1 })
    .skip((page - 1) * limit)
    .limit(limit + 1)
    .toArray();
  return {
    selected: await views(records, projects.slice(0, limit), 720),
    more: projects.length > limit,
  };
}
export async function publishedSlugs() {
  if (!hasDatabase()) return [];
  return (await tables()).projects
    .find(visible, { projection: { _id: 0, slug: 1 } })
    .limit(49000)
    .toArray();
}
