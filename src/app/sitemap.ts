import type { MetadataRoute } from "next";
import { publishedSlugs } from "@/server/services/portfolio";
export const dynamic = "force-dynamic";
import { guides } from "@/lib/guides";
import { coreServices, siteConfig } from "@/lib/site-config";

const staticPublicRoutes = [
  "",
  "/about",
  "/services",
  "/interactive-demos",
  "/industries",
  "/portfolio",
  "/process",
  "/insights",
  "/contact",
  "/privacy-policy",
  "/terms",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (process.env.VERCEL_ENV === "preview" || !siteConfig.configuredUrl) {
    return [];
  }

  const baseUrl = siteConfig.configuredUrl;

  const staticEntries: MetadataRoute.Sitemap = staticPublicRoutes.map((routePath) => ({
    url: `${baseUrl}${routePath}`,

    changeFrequency: routePath === "" ? "weekly" : "monthly",
    priority: routePath === "" ? 1 : routePath === "/services" ? 0.9 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = coreServices.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,

    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...(await publishedSlugs()).map((project) => ({
      url: baseUrl + "/portfolio/" + project.slug,
    })),
    ...guides.map((guide) => ({ url: baseUrl + "/insights/" + guide.slug })),
  ];
}
