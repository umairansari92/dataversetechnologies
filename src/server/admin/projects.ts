import "server-only";
import { notFound } from "next/navigation";
import { z } from "zod";
import type { ClientSession } from "mongodb";
import { projectInput, slugOf } from "@/lib/cms";
import type { Tables } from "../db/models";
import { logEvent, reject } from "../db";
import { views } from "../services/project-views";
import { authorizedWrite, owner } from "../security/owner";
import { protectedData } from "./guard";
import { uploadLimit } from "../config";
import { projectList, type Search } from "./queries";

export async function projectEditor(id: string) {
  const { records } = await protectedData("projects");
  if (id === "new") return { project: null, limit: uploadLimit() };
  if (!z.uuid().safeParse(id).success) notFound();
  const item = await records.projects.findOne({
    _id: id,
    deletedAt: { $exists: false },
  });
  if (!item) notFound();
  const [project] = await views(records, [item], 900);
  if (!project || project.images.length !== item.images.length)
    throw Error("Restore image configuration before editing");
  return { project, limit: uploadLimit() };
}
export async function library(search: Search) {
  const { records } = await protectedData("projects");
  const result = await projectList(search);
  const previews = await views(records, result.rows, 240);
  return {
    ...result,
    previews: previews.map((project, index) => {
      const row = result.rows[index];
      if (!row) throw Error("Project unavailable");
      return {
        project,
        updatedAt: row.updatedAt,
        complete: project.images.length === row.images.length,
      };
    }),
  };
}

async function detach(
  records: Tables,
  session: ClientSession,
  actorId: string,
  projectId: string,
  ids: string[],
) {
  if (!ids.length) return;
  const now = new Date();
  await records.assets.updateMany(
    { projectId, _id: { $in: ids }, state: "attached" },
    { $set: { state: "remove", updatedAt: now, nextAttempt: now } },
    { session },
  );
  for (const id of ids) await logEvent(actorId, "image.removed", id, session);
}
export async function saveProject(body: unknown, token?: string) {
  const parsed = projectInput.safeParse(body);
  if (!parsed.success) reject(422, "VALIDATION_ERROR");
  const { id, revision, images, ...fields } = parsed.data;
  const creating = revision === 0;
  const permission = fields.status !== "draft" ? "publish" : "projects";
  return authorizedWrite(token, permission, async (records, session, actorId) => {
    const existing = creating
      ? null
      : await records.projects.findOne(
          { _id: id, revision, deletedAt: { $exists: false } },
          { session },
        );
    if (!creating && !existing) reject(409, "STALE_RECORD");
    if (existing?.status === "published" && fields.status === "draft") {
      // Taking a site offline is a sensitive action too.
      await owner(token, "publish", true, session);
    }
    const slug = existing?.slug || slugOf(fields.title);
    if (!slug) reject(422, "INVALID_TITLE");
    if (creating && (images.length || fields.status !== "draft"))
      reject(422, "DRAFT_REQUIRED");
    const now = new Date();
    const assets = await records.assets
      .find(
        {
          projectId: id,
          ownerId: actorId,
          _id: { $in: images.map((image) => image.id) },
          $or: [{ state: "staged", nextAttempt: { $gt: now } }, { state: "attached" }],
        },
        { session },
      )
      .toArray();
    if (assets.length !== images.length) reject(422, "INVALID_IMAGE");
    const staged = assets
      .filter((asset) => asset.state === "staged")
      .map((asset) => asset._id);
    if (staged.length) {
      const result = await records.assets.updateMany(
        { projectId: id, ownerId: actorId, _id: { $in: staged }, state: "staged" },
        { $set: { state: "attached", updatedAt: now } },
        { session },
      );
      if (result.matchedCount !== staged.length) reject(409, "STALE_RECORD");
      for (const image of staged)
        await logEvent(actorId, "image.attached", image, session);
    }
    await detach(
      records,
      session,
      actorId,
      id,
      existing?.images
        .filter((image) => !images.some((selection) => selection.id === image.id))
        .map((image) => image.id) ?? [],
    );
    const updated = {
      ...fields,
      images,
      slug,
      revision: revision + 1,
      updatedAt: now,
      publishedAt:
        fields.status === "published" ? (existing?.publishedAt ?? now) : null,
    };
    if (creating)
      await records.projects.insertOne(
        { ...updated, _id: id, createdAt: now },
        { session },
      );
    else if (
      !(
        await records.projects.updateOne(
          { _id: id, revision, deletedAt: { $exists: false } },
          { $set: updated },
          { session },
        )
      ).matchedCount
    )
      reject(409, "STALE_RECORD");
    const action = creating
      ? "created"
      : existing?.status === fields.status
        ? "updated"
        : fields.status === "draft"
          ? "unpublished"
          : fields.status;
    await logEvent(actorId, "project." + action, id, session);
    return { id, slug, revision: updated.revision };
  });
}
const deletion = z.strictObject({
  id: z.uuid(),
  revision: z.int().positive(),
  confirm: z.literal(true),
});
export async function deleteProject(body: unknown, token?: string) {
  const parsed = deletion.safeParse(body);
  if (!parsed.success) reject(422, "VALIDATION_ERROR");
  const { id, revision } = parsed.data;
  return authorizedWrite(token, "delete", async (records, session, actorId) => {
    const now = new Date();
    const project = await records.projects.findOneAndUpdate(
      { _id: id, revision, deletedAt: { $exists: false } },
      {
        $set: {
          status: "archived",
          images: [],
          deletedAt: now,
          updatedAt: now,
          publishedAt: null,
        },
        $inc: { revision: 1 },
      },
      { session, returnDocument: "before" },
    );
    if (!project) reject(409, "STALE_RECORD");
    await detach(
      records,
      session,
      actorId,
      id,
      project.images.map((image) => image.id),
    );
    await logEvent(actorId, "project.deleted", id, session);
    return { slug: project.slug };
  });
}
