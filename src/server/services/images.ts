import "server-only";
import sharp from "sharp";
import { acceptsImageType } from "../../lib/cms.ts";
import { imageLimit } from "../config.ts";
import { reject } from "../db/index.ts";
import { matchesContainer, singleWebp } from "./image-container.ts";

const maxPixels = 8_000_000;
const maxSide = 4096;
const previewSide = 2048;
const inputOptions = {
  failOn: "warning",
  limitInputPixels: maxPixels,
  ignoreIcc: true,
} as const;

export async function inspectImage(file: Buffer, mime: string, extension: string) {
  const limit = imageLimit();
  if (file.length > limit) reject(413, "PAYLOAD_TOO_LARGE");
  if (!acceptsImageType(mime, extension) || !matchesContainer(file, mime))
    reject(415, "UNSUPPORTED_TYPE");

  const decoder = sharp(file, inputOptions);
  const header = await decoder.metadata().catch(() => null);
  if (
    !header ||
    header.width < 1 ||
    header.height < 1 ||
    header.width > maxSide ||
    header.height > maxSide ||
    header.width * header.height > maxPixels ||
    (header.pages ?? 1) !== 1 ||
    (header.format === "heif"
      ? mime !== "image/avif" || header.compression !== "av1"
      : mime !== "image/" + header.format)
  )
    reject(422, "INVALID_IMAGE");

  // Decode every pixel before downscaling. The new encoder receives only RGBA.
  const pixels = await decoder
    .autoOrient()
    .toColourspace("srgb")
    .ensureAlpha()
    .raw()
    .timeout({ seconds: 5 })
    .toBuffer({ resolveWithObject: true })
    .catch(() => null);
  if (
    !pixels ||
    pixels.info.channels !== 4 ||
    pixels.data.length !== header.width * header.height * 4
  )
    reject(422, "INVALID_IMAGE");
  const { width, height, channels } = pixels.info;
  const output = await sharp(pixels.data, {
    raw: { width, height, channels },
    limitInputPixels: maxPixels,
  })
    .resize({
      width: previewSide,
      height: previewSide,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 85 })
    .timeout({ seconds: 5 })
    .toBuffer({ resolveWithObject: true })
    .catch(() => null);
  if (!output || output.data.length > limit || !singleWebp(output.data))
    reject(422, "INVALID_IMAGE");
  const result = await sharp(output.data, inputOptions)
    .metadata()
    .catch(() => null);
  if (
    !result ||
    result.format !== "webp" ||
    (result.pages ?? 1) !== 1 ||
    result.width !== output.info.width ||
    result.height !== output.info.height ||
    result.width > previewSide ||
    result.height > previewSide ||
    result.exif ||
    result.xmp ||
    result.iptc ||
    result.icc
  )
    reject(422, "INVALID_IMAGE");
  return output;
}
