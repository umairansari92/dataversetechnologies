import "server-only";
import { z } from "zod";

export const hasDatabase = () => !!process.env.MONGODB_URI;
export function databaseConfig() {
  const uri = process.env.MONGODB_URI ?? "";
  const local =
    !process.env.VERCEL &&
    /^mongodb:\/\/(?:127\.0\.0\.1|localhost):\d+\/(?:\?.*)?$/.test(uri);
  if (
    !local &&
    (!uri.startsWith("mongodb+srv://") ||
      /tlsinsecure|tlsallow|ssl=false|tls=false|proxyhost/i.test(uri))
  )
    throw new Error("Database configuration required");
  const name = z
    .string()
    .regex(/^[a-zA-Z][a-zA-Z0-9_]{1,47}$/)
    .parse(process.env.MONGODB_DATABASE);
  if (["admin", "local", "config"].includes(name))
    throw new Error("Use a dedicated database");
  return { uri, name, local };
}
export function encryptionKey() {
  const key = Buffer.from(process.env.MFA_ENCRYPTION_KEY ?? "", "base64");
  if (key.length !== 32) throw new Error("Missing MFA key");
  return key;
}
export function mailConfig() {
  return z
    .strictObject({ from: z.email(), to: z.email(), key: z.string().trim().min(10) })
    .safeParse({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.CONTACT_NOTIFICATION_EMAIL,
      key: process.env.RESEND_API_KEY,
    });
}
export function cloudConfig() {
  const cloud_name = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY,
    api_secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud_name || !/^[-a-zA-Z0-9_]+$/.test(cloud_name) || !api_key || !api_secret)
    throw new Error("Media setup incomplete");
  return { cloud_name, api_key, api_secret, secure: true };
}
export function scanConfig() {
  const settings = process.env;
  const host = z
    .string()
    .regex(/^[a-zA-Z0-9.-]+$/)
    .parse(settings.CLAMD_HOST);
  const pem = (value?: string) =>
    Buffer.from(z.string().min(40).parse(value), "base64");
  return {
    host,
    servername: host,
    port: z.coerce
      .number()
      .int()
      .min(1)
      .max(65535)
      .parse(settings.CLAMD_PORT ?? 3310),
    ca: pem(settings.CLAMD_CA_BASE64),
    cert: pem(settings.CLAMD_CERT_BASE64),
    key: pem(settings.CLAMD_KEY_BASE64),
  };
}
export const imageLimit = () =>
  z.coerce
    .number()
    .int()
    .min(1024)
    .max(4 * 1024 * 1024)
    .parse(process.env.PROJECT_IMAGE_MAX_BYTES ?? 2097152);
