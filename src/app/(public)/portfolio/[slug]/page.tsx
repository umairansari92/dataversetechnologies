import { notFound } from "next/navigation";
import { publishedProject } from "@/server/services/portfolio";
import { ProjectArticle } from "@/components/public/project-article";
import { buildPageMetadata } from "@/lib/seo";
type Details = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Details) {
  const project = (await publishedProject((await params).slug)) ?? notFound();
  const metadata = buildPageMetadata({
    title:
      project.seoTitle || [project.title, project.category].filter(Boolean).join(" | "),
    description: project.seoDescription || project.tagline,
    path: "/portfolio/" + project.slug,
  });
  const cover = project.images[0];
  return cover
    ? {
        ...metadata,
        openGraph: {
          ...metadata.openGraph,
          images: [{ url: cover.url, alt: cover.alt }],
        },
      }
    : metadata;
}
export default async function ProjectPage({ params }: Details) {
  const project = (await publishedProject((await params).slug)) ?? notFound();
  return <ProjectArticle project={project} />;
}
