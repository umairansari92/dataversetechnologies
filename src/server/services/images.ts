import "server-only";
import sharp from "sharp";
import { imageTypes } from "../../lib/cms.ts";
import { imageLimit } from "../config.ts";
import { reject } from "../db/index.ts";
import { scanImage } from "../integrations/scanner.ts";

function signature(file: Buffer) {
  if (file.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return "image/jpeg";
  if (file.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")))
    return "image/png";
  if (
    file.toString("latin1", 0, 4) === "RIFF" &&
    file.toString("latin1", 8, 12) === "WEBP" &&
    file.readUInt32LE(4) === file.length - 8
  )
    return "image/webp";
  if (file.toString("latin1", 4, 12) === "ftypavif") return "image/avif";
}
export async function inspectImage(
  file: Buffer,
  mime: string,
  extension: string,
  scan = scanImage,
) {
  if (file.length > imageLimit()) reject(413, "PAYLOAD_TOO_LARGE");
  const type = signature(file);
  if (!type || type !== mime || !imageTypes[type].includes(extension))
    reject(415, "UNSUPPORTED_TYPE");
  if (!(await scan(file))) reject(422, "UNSAFE_MEDIA");
  const decoded = sharp(file, { failOn: "warning", limitInputPixels: 8_000_000 });
  const info = await decoded.metadata().catch(() => null);
  if (
    !info ||
    info.width > 4096 ||
    info.height > 4096 ||
    (info.pages ?? 1) !== 1 ||
    (info.format === "heif"
      ? type !== "image/avif" || info.compression !== "av1"
      : type !== "image/" + info.format)
  )
    reject(422, "INVALID_IMAGE");
  const output = await decoded
    .rotate()
    .resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 85 })
    .toBuffer({ resolveWithObject: true })
    .catch(() => null);
  if (!output || output.data.length > imageLimit()) reject(422, "INVALID_IMAGE");
  if (!(await scan(output.data))) reject(422, "UNSAFE_MEDIA");
  return output;
}
