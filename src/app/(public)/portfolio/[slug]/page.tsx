import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { ProjectCover } from "@/components/public/business/work";
import { buildPageMetadata } from "@/lib/seo";
type Details = { params: Promise<{ slug: string }> };
function resolveProject(slug: string) {
  return projects.find((project) => project.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Details) {
  const project = resolveProject((await params).slug);
  return buildPageMetadata({
    title: project.title + " | " + project.category,
    description: project.summary,
    path: "/portfolio/" + project.slug,
  });
}
export default async function ProjectPage({ params }: Details) {
  const project = resolveProject((await params).slug);
  return (
    <article className="frame band">
      <Link href="/portfolio" className="jump mb-8">
        All projects
      </Link>
      <div className="split items-center">
        <div>
          <p className="lens">
            {project.category} · {project.status}
          </p>
          <h1 className="heading">{project.title}</h1>
          <p className="lead">{project.summary}</p>
        </div>
        <ProjectCover project={project} />
      </div>
      <div className="split border-foreground/15 mt-14 border-t pt-10">
        <div>
          <h2 className="subheading">What it does</h2>
          <ul className="text-detail mt-4 list-disc space-y-2 pl-5">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="subheading">Built with</h2>
          <p className="lead">{project.technologies.join(" · ")}</p>
          <Link className="action primary mt-7" href="/contact">
            Discuss a similar project
          </Link>
        </div>
      </div>
    </article>
  );
}
