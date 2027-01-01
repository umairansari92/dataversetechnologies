import "server-only";
import { crc32 } from "node:zlib";

// Check file boundaries before decoding. Sharp remains responsible for the codecs.
const pngHeader = Buffer.from("89504e470d0a1a0a", "hex");
const maxChunks = 4096;

function singlePng(file: Buffer) {
  if (!file.subarray(0, 8).equals(pngHeader)) return false;
  let offset = 8;
  for (let count = 0; count < maxChunks && offset + 12 <= file.length; count++) {
    const size = file.readUInt32BE(offset);
    const type = file.toString("latin1", offset + 4, offset + 8);
    const end = offset + 8 + size;
    if (end + 4 > file.length || (count === 0 && type !== "IHDR")) return false;
    if (type === "acTL" || type === "fcTL" || type === "fdAT") return false;
    if (crc32(file.subarray(offset + 4, end)) !== file.readUInt32BE(end)) return false;
    if (type === "IEND") return size === 0 && end + 4 === file.length;
    offset = end + 4;
  }
  return false;
}

export function singleWebp(file: Buffer) {
  if (
    file.length < 20 ||
    file.toString("latin1", 0, 4) !== "RIFF" ||
    file.readUInt32LE(4) !== file.length - 8 ||
    file.toString("latin1", 8, 12) !== "WEBP"
  )
    return false;
  let offset = 12;
  let frames = 0;
  for (let count = 0; count < maxChunks && offset + 8 <= file.length; count++) {
    const type = file.toString("latin1", offset, offset + 4);
    const size = file.readUInt32LE(offset + 4);
    const end = offset + 8 + size;
    if (end > file.length) return false;
    if (type === "VP8 " || type === "VP8L") frames++;
    else if (type === "VP8X") {
      if (count !== 0 || size !== 10 || file.readUInt8(offset + 8) & 2) return false;
    } else if (!["ALPH", "ICCP", "EXIF", "XMP "].includes(type)) return false;
    offset = end + (size % 2);
    if (offset === file.length) return frames === 1;
  }
  return false;
}

function singleAvif(file: Buffer) {
  if (file.toString("latin1", 4, 12) !== "ftypavif") return false;
  let offset = 0;
  let hasMetadata = false,
    hasPixels = false;
  for (let count = 0; count < maxChunks && offset + 8 <= file.length; count++) {
    const size = file.readUInt32BE(offset);
    const type = file.toString("latin1", offset + 4, offset + 8);
    if (size < 8 || offset + size > file.length) return false;
    if (count === 0) {
      if (size < 16 || size % 4 !== 0 || file.subarray(16, size).includes("avis"))
        return false;
    } else if (type === "meta" && !hasMetadata) hasMetadata = true;
    else if (type === "mdat") hasPixels = true;
    else if (type !== "free" && type !== "skip") return false;
    offset += size;
    if (offset === file.length) return hasMetadata && hasPixels;
  }
  return false;
}

function singleJpeg(file: Buffer) {
  if (file.length < 4 || file.readUInt16BE(0) !== 0xffd8) return false;
  // Skip length-delimited segments, including any embedded EXIF thumbnail.
  let offset = 2;
  let inScan = false;
  let segments = 0;
  while (offset < file.length) {
    if (inScan) offset = file.indexOf(0xff, offset);
    if (offset < 0 || file[offset] !== 0xff) return false;
    while (file[offset] === 0xff) offset++;
    if (offset >= file.length) return false;
    const marker = file.readUInt8(offset++);
    if (inScan && (marker === 0 || (marker >= 0xd0 && marker <= 0xd7))) continue;
    if (marker === 0xd9) return offset === file.length;
    if (++segments > maxChunks || marker === 0xd8 || offset + 2 > file.length)
      return false;
    const size = file.readUInt16BE(offset);
    if (size < 2 || offset + size > file.length) return false;
    inScan = marker === 0xda;
    offset += size;
  }
  return false;
}

export function matchesContainer(file: Buffer, mime: string) {
  switch (mime) {
    case "image/jpeg":
      return singleJpeg(file);
    case "image/png":
      return singlePng(file);
    case "image/webp":
      return singleWebp(file);
    case "image/avif":
      return singleAvif(file);
    default:
      return false;
  }
}
