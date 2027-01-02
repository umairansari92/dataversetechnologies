import "server-only";
import { cache } from "react";
import { workspaceEnabled } from "../config";
import { tables } from "../db";
import { views } from "./project-views";
import { preferences, defaults } from "@/lib/cms";

const visible = {
  status: "published" as const,
  deletedAt: { $exists: false },
  publishedAt: { $type: "date" as const },
};
export const publishedProject = cache(async (slug: string) => {
  if (!/^[a-z0-9-]{1,96}$/.test(slug)) return null;
  if (!workspaceEnabled()) return null;
  const records = await tables();
  const project = await records.projects.findOne({ ...visible, slug });
  return project ? (await views(records, [project], 1500))[0] : null;
});
async function projectList(all: boolean, page: number) {
  if (!workspaceEnabled()) return { selected: [], more: false };
  const records = await tables();
  const settings = all ? null : await records.settings.findOne({ _id: "default" });
  const limit = all
    ? 12
    : preferences.shape.featuredLimit
        .catch(defaults.featuredLimit)
        .parse(settings?.featuredLimit);
  const projects = await records.projects
    .find({ ...visible, ...(all ? {} : { isFeatured: true }) })
    .sort({ displayOrder: 1, _id: 1 })
    .skip((page - 1) * limit)
    .limit(limit + 1)
    .toArray();
  return {
    selected: await views(records, projects.slice(0, limit), 720),
    more: projects.length > limit,
  };
}
export async function publishedProjects(all: boolean, page: number) {
  try {
    return await projectList(all, page);
  } catch {
    console.error(JSON.stringify({ event: "portfolio.unavailable" }));
    return { selected: [], more: false };
  }
}

export async function publishedSlugs() {
  if (!workspaceEnabled()) return [];
  return (await tables()).projects
    .find(visible, { projection: { _id: 0, slug: 1 } })
    .limit(49000)
    .toArray();
}
