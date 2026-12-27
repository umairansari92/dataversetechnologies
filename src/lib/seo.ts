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
 * Canonical and Open Graph URLs are emitted only when NEXT_PUBLIC_SITE_URL is set,
 * preventing accidental `localhost` canonicals in production builds.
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
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
