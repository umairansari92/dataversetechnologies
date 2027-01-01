import "server-only";
import { projects } from "@/lib/projects";
import type { ProjectView } from "@/lib/cms";

// These entries are read-only. Only the database supplies records in active mode.
export const initialCatalog: ProjectView[] = projects.map((item, displayOrder) => ({
  id: item.slug,
  revision: 0,
  slug: item.slug,
  title: item.title,
  tagline: item.summary,
  category: item.category,
  kind: item.status,
  status: "published",
  isFeatured: item.featured,
  features: [...item.features],
  technologies: [...item.technologies],
  liveUrl: "",
  githubUrl: "",
  linkedinUrl: "",
  seoTitle: "",
  seoDescription: "",
  displayOrder,
  images:
    item.image && item.alt
      ? [
          {
            id: item.slug,
            url: "/work/" + item.image + ".webp",
            alt: item.alt,
            width: 980,
            height: 484,
          },
        ]
      : [],
}));
