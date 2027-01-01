import { z } from "zod";

export const inquiryStates = [
  "NEW",
  "READ",
  "IN_PROGRESS",
  "REPLIED",
  "CLOSED",
  "SPAM",
] as const;
export const projectStates = ["draft", "published", "archived"] as const;
export const imageTypes = {
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "image/webp": ["webp"],
  "image/avif": ["avif"],
};
export function acceptsImageType(mime: string, extension: string) {
  return Object.entries(imageTypes).some(
    ([type, extensions]) => mime === type && extensions.includes(extension),
  );
}
export const MAX_IMAGES = 5;
export const textField = (length: number) =>
  z
    .string()
    .normalize()
    .trim()
    .max(length)
    .refine(
      (value) => value.isWellFormed() && !/[\p{Cc}\p{Bidi_Control}]/u.test(value),
    );
const required = (length: number) => textField(length).refine((value) => !!value);
function safeLink(kind: "live" | "github" | "linkedin") {
  return textField(600)
    .refine((value) => {
      if (!value) return kind !== "live";
      if (
        !URL.canParse(value) ||
        !/^https:\/\/[^/]/i.test(value) ||
        /[\\\s]/.test(value)
      )
        return false;
      const url = new URL(value);
      if (
        url.protocol !== "https:" ||
        url.username ||
        url.password ||
        url.port ||
        !url.hostname.includes(".")
      )
        return false;
      if (kind === "github")
        return (
          ["github.com", "www.github.com"].includes(url.hostname) &&
          /^\/[\w.-]+(\/[\w.-]+)?\/?$/.test(url.pathname)
        );
      if (kind === "linkedin")
        return (
          ["www.linkedin.com", "linkedin.com"].includes(url.hostname) &&
          /^\/(?:posts\/[\w-]+|(?:embed\/)?feed\/update\/urn:li:(?:activity|share|ugcPost):\d{8,24})\/?$/.test(
            url.pathname,
          )
        );
      return true;
    })
    .transform((value) => {
      if (!value) return value;
      const url = new URL(value);
      if (kind === "linkedin") {
        url.hostname = "www.linkedin.com";
        url.pathname = url.pathname.replace(/^\/embed\//, "/");
        url.search = "";
        url.hash = "";
      }
      return url.href;
    });
}
export const projectFields = z.strictObject({
  title: required(96),
  tagline: required(220),
  category: textField(64),
  kind: textField(64),
  liveUrl: safeLink("live"),
  githubUrl: safeLink("github"),
  linkedinUrl: safeLink("linkedin"),
  features: z.array(required(160)).max(12),
  technologies: z.array(required(50)).max(16),
  isFeatured: z.boolean(),
  displayOrder: z.int().min(0).max(99999),
  seoTitle: textField(90),
  seoDescription: textField(200),
  status: z.enum(projectStates),
});
export const imageSelection = z.strictObject({ id: z.uuid(), alt: required(180) });
export const projectInput = projectFields.extend({
  id: z.uuid(),
  revision: z.int().nonnegative(),
  images: z
    .array(imageSelection)
    .max(MAX_IMAGES)
    .refine(
      (images) => new Set(images.map((image) => image.id)).size === images.length,
    ),
});
export type ProjectInput = z.infer<typeof projectInput>;
export type ProjectFields = z.infer<typeof projectFields>;
export type ImageView = {
  id: string;
  alt: string;
  url: string;
  width: number;
  height: number;
};
export type ProjectView = ProjectFields & {
  id: string;
  revision: number;
  slug: string;
  images: ImageView[];
};
export const preferences = z.strictObject({
  featuredLimit: z.int().min(1).max(4),
  notifications: z.boolean(),
});
export const defaults = { featuredLimit: 4, notifications: true };
export function slugOf(title: string) {
  return title
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 96);
}
