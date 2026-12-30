import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        ...(process.env.VERCEL_ENV === "preview"
          ? { disallow: "/" }
          : { allow: "/", disallow: ["/admin", "/api/"] }),
      },
    ],
    ...(process.env.VERCEL_ENV !== "preview" && siteConfig.configuredUrl
      ? { sitemap: `${siteConfig.configuredUrl}/sitemap.xml` }
      : {}),
  };
}
