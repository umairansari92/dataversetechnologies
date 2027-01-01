import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { MAX_IMAGES } from "@/lib/cms";
import { owner, authorizedWrite } from "../security/owner";
import { assetPath, storeImage, signedImage } from "../integrations/cloud";
import { logEvent, tables, reject } from "../db";
import { inspectImage } from "./images";
import type { Asset } from "../db/models";
export async function stage(
  token: string | undefined,
  projectId: string,
  file: Buffer,
  mime: string,
  extension: string,
) {
  const actorId = await owner(token, "images");
  const records = await tables();
  if (
    !z.uuid().safeParse(projectId).success ||
    !(await records.projects.findOne({ _id: projectId, deletedAt: { $exists: false } }))
  )
    reject(404, "NOT_FOUND");
  const clean = await inspectImage(file, mime, extension);
  const now = new Date(),
    id = randomUUID();
  const asset: Asset = {
    _id: id,
    publicId: assetPath(projectId, id),
    projectId,
    ownerId: actorId,
    state: "uploading",
    width: clean.info.width,
    height: clean.info.height,
    bytes: clean.data.length,
    format: "webp",
    secureUrl: "",
    version: 0,
    createdAt: now,
    updatedAt: now,
    nextAttempt: new Date(Date.now() + 3600000),
    attempts: 0,
  };
  await authorizedWrite(token, "images", async (records, session) => {
    // Serializing through the owner write protects the staging quota across tabs.
    const project = await records.projects.findOne(
      { _id: projectId, deletedAt: { $exists: false } },
      { session },
    );
    if (!project) reject(404, "NOT_FOUND");
    if (
      (await records.assets.countDocuments(
        { projectId, state: { $in: ["staged", "uploading"] } },
        { session },
      )) >= MAX_IMAGES
    )
      reject(409, "STAGING_FULL");
    await records.assets.insertOne(asset, { session });
  });
  const stored = await storeImage(asset, clean.data);
  const prepared = { ...asset, ...stored };
  await authorizedWrite(token, "images", async (records, session, ownerId) => {
    const project = await records.projects.findOne(
      { _id: projectId, deletedAt: { $exists: false } },
      { session },
    );
    if (!project) reject(404, "NOT_FOUND");
    const result = await records.assets.updateOne(
      { _id: id, projectId, ownerId, state: "uploading" },
      { $set: { ...stored, state: "staged", updatedAt: new Date() } },
      { session },
    );
    if (!result.matchedCount) reject(409, "STALE_RECORD");
    await logEvent(ownerId, "image.uploaded", projectId, session);
  });
  return {
    id,
    url: signedImage(prepared, 680),
    width: asset.width,
    height: asset.height,
    alt: "",
  };
}
