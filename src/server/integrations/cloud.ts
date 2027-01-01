import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { z } from "zod";
import { cloudConfig } from "../config.ts";
import type { Asset } from "../db/models.ts";

export function assetPath(projectId: string, id: string) {
  return "dataverse/projects/" + z.uuid().parse(projectId) + "/" + z.uuid().parse(id);
}
const options = () => ({
  ...cloudConfig(),
  signature_algorithm: "sha256",
  resource_type: "image" as const,
  type: "authenticated" as const,
});
export function signedImage(asset: Asset, width: number) {
  if (asset.publicId !== assetPath(asset.projectId, asset._id) || !asset.version)
    throw Error("Invalid media reference");
  return cloudinary.url(asset.publicId, {
    ...options(),
    sign_url: true,
    version: String(asset.version),
    format: "webp",
    fetch_format: "auto",
    quality: "auto",
    width,
    crop: "limit",
    analytics: false,
  });
}
export async function storeImage(asset: Asset, file: Buffer) {
  const config = options();
  const response = await new Promise<unknown>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        ...config,
        public_id: assetPath(asset.projectId, asset._id),
        overwrite: false,
        allowed_formats: ["webp"],
        timeout: 15000,
      },
      (error, result) =>
        error ? reject(new Error("Media unavailable")) : resolve(result),
    );
    stream.on("error", reject);
    stream.end(file);
  });
  const result = z
    .object({
      public_id: z.literal(asset.publicId),
      resource_type: z.literal("image"),
      type: z.literal("authenticated"),
      version: z.int().positive(),
      format: z.literal("webp"),
      bytes: z.literal(file.length),
      width: z.literal(asset.width),
      height: z.literal(asset.height),
      secure_url: z.url(),
    })
    .parse(response);
  const url = new URL(result.secure_url);
  if (
    url.origin !== "https://res.cloudinary.com" ||
    url.pathname !==
      "/" +
        config.cloud_name +
        "/image/authenticated/v" +
        result.version +
        "/" +
        asset.publicId +
        ".webp"
  )
    throw Error("Unexpected asset");
  return { version: result.version, secureUrl: url.href };
}
export async function destroyImage(asset: Asset) {
  if (asset.publicId !== assetPath(asset.projectId, asset._id))
    throw Error("Invalid media reference");
  const config = { ...options(), invalidate: true, timeout: 10000 };
  const result: unknown = await cloudinary.uploader.destroy(asset.publicId, config);
  z.object({ result: z.enum(["ok", "not found"]) }).parse(result);
}
