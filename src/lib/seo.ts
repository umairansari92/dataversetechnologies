import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

/**
 * Generates consistent, unique Metadata per public route.
 * Canonical and Open Graph URLs use the configured site URL or Vercel's
 * production hostname. Preview deployment URLs are never used as a fallback.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = siteConfig.configuredUrl
    ? `${siteConfig.configuredUrl}${normalizedPath === "/" ? "" : normalizedPath}`
    : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: normalizedPath } } : {}),
    openGraph: {
      type: "website",
      ...(canonicalUrl ? { images: ["/home/share.webp"] } : {}),
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    robots:
      noIndex || process.env.VERCEL_ENV === "preview"
        ? { index: false, follow: false }
        : { index: true, follow: true },
  };
}
