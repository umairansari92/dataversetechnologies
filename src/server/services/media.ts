import { createHash, randomUUID } from "node:crypto";
import sharp from "sharp";
import { z } from "zod";
import type { AccessControl, MediaScope } from "../security/access";

export const mediaLimit = 2 * 1024 * 1024;
const imageInput = z.strictObject({
  projectId: z.uuid(),
  fileName: z.string().regex(/^[a-zA-Z0-9_-]{1,80}\.webp$/),
  contentType: z.literal("image/webp"),
  bytes: z
    .instanceof(Uint8Array)
    .refine((value) => value.length >= 24 && value.length <= mediaLimit),
});
export interface MediaGateway {
  // Both storage calls MUST enforce session, revision, project and assignment in the query.
  writable(scope: MediaScope): Promise<boolean>;
  savePrivateDraft(scope: MediaScope, key: string, bytes: Buffer): Promise<boolean>;
  scanAll(bytes: Buffer, signal: AbortSignal): Promise<unknown>;
}
const scanResult = z.strictObject({
  verdict: z.literal("clean"),
  sha256: z.string().length(64),
  bytesScanned: z.int(),
});
async function clean(gateway: MediaGateway, bytes: Buffer) {
  const digest = createHash("sha256").update(bytes).digest("hex");
  const signal = AbortSignal.timeout(5000);
  const result = scanResult.safeParse(
    await Promise.race([
      gateway.scanAll(Buffer.from(bytes), signal),
      new Promise<null>((resolve) =>
        signal.addEventListener("abort", () => resolve(null), { once: true }),
      ),
    ]),
  );
  return (
    result.success &&
    result.data.sha256 === digest &&
    result.data.bytesScanned === bytes.length
  );
}

async function sanitized(bytes: Buffer) {
  try {
    const decoder = sharp(bytes, { limitInputPixels: 8_000_000, failOn: "warning" });
    const info = await decoder.metadata();
    if (
      info.format !== "webp" ||
      (info.pages ?? 1) !== 1 ||
      info.width > 4096 ||
      info.height > 4096
    )
      return null;
    // One decoded image, no original filename, EXIF, XMP or trailing file data.
    const output = await decoder
      .rotate()
      .resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();
    return output.length <= mediaLimit ? output : null;
  } catch {
    return null;
  }
}

export function draftMedia(access: AccessControl, gateway: MediaGateway) {
  return async function submit(token: unknown, candidate: unknown) {
    try {
      const input = imageInput.safeParse(candidate);
      if (!input.success) return 422;
      const { projectId, bytes } = input.data;
      const permission = await access.mediaScope(token, projectId);
      if (permission.status !== 200) return permission.status;
      if (!(await gateway.writable(permission.authorizedResourceScope))) return 403;
      const original = Buffer.from(bytes);
      if (
        original.toString("latin1", 0, 4) !== "RIFF" ||
        original.readUInt32LE(4) !== original.length - 8 ||
        original.toString("latin1", 8, 12) !== "WEBP" ||
        !["VP8 ", "VP8L", "VP8X"].includes(original.toString("latin1", 12, 16))
      )
        return 422;
      if (!(await clean(gateway, original))) return 422;
      const output = await sanitized(original);
      if (!output || !(await clean(gateway, output))) return 422;
      const recheck = await access.mediaScope(token, projectId);
      if (recheck.status !== 200) return recheck.status;
      const saved = await gateway.savePrivateDraft(
        recheck.authorizedResourceScope,
        randomUUID() + ".webp",
        output,
      );
      return saved ? 201 : 403;
    } catch {
      console.error(JSON.stringify({ event: "media.unavailable" }));
      return 503;
    }
  };
}
