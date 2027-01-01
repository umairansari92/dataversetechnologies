import "server-only";
import type { Tables, Project } from "../db/models";
import { signedImage } from "../integrations/cloud";
import { projectFields } from "@/lib/cms";
import type { ImageView, ProjectView } from "@/lib/cms";
export async function views(
  records: Tables,
  rows: Project[],
  width: number,
): Promise<ProjectView[]> {
  const ids = rows.flatMap((project) => project.images.map((image) => image.id));
  const assets = ids.length
    ? await records.assets.find({ _id: { $in: ids }, state: "attached" }).toArray()
    : [];
  const lookup = new Map(assets.map((asset) => [asset._id, asset]));
  return rows.map((project) => {
    const {
      title,
      tagline,
      slug,
      category,
      kind,
      liveUrl,
      githubUrl,
      linkedinUrl,
      features,
      technologies,
      displayOrder,
      isFeatured,
      seoTitle,
      seoDescription,
      status,
      revision,
    } = project;
    const images: ImageView[] = [];
    for (const { id, alt } of project.images) {
      const asset = lookup.get(id);
      if (!asset || asset.projectId !== project._id) continue;
      try {
        images.push({
          id,
          alt,
          width: asset.width,
          height: asset.height,
          url: signedImage(asset, width),
        });
      } catch {
        console.error(JSON.stringify({ event: "media.delivery_unavailable" }));
      }
    }
    const fields = projectFields.parse({
      title,
      tagline,
      category,
      kind,
      liveUrl,
      githubUrl,
      linkedinUrl,
      features,
      technologies,
      displayOrder,
      isFeatured,
      seoTitle,
      seoDescription,
      status,
    });
    return { id: project._id, slug, revision, ...fields, images };
  });
}
