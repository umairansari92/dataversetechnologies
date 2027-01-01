import Link from "next/link";
import Image from "next/image";
import type { ProjectView } from "@/lib/cms";
import { ProjectCover } from "./business/project-cover";
export function ProjectArticle({
  project,
  preview = false,
}: {
  project: ProjectView;
  preview?: boolean;
}) {
  return (
    <article className="frame band">
      {!preview && (
        <Link href="/portfolio" className="jump mb-8">
          All projects
        </Link>
      )}
      <div className="split items-center">
        <div>
          <p className="lens">
            {[project.category, project.kind].filter(Boolean).join(" · ")}
          </p>
          <h1 className="heading">{project.title}</h1>
          <p className="lead">{project.tagline}</p>
        </div>
        <ProjectCover project={project} />
      </div>
      <div className="split border-foreground/15 mt-14 border-t pt-10">
        <div>
          {project.features.length > 0 && <h2 className="subheading">What it does</h2>}
          <ul className="text-detail mt-4 list-disc space-y-2 pl-5">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        <div>
          {project.technologies.length > 0 && (
            <h2 className="subheading">Built with</h2>
          )}
          <p className="lead">{project.technologies.join(" · ")}</p>
          <div className="actions">
            {[
              ["Visit project", project.liveUrl],
              ["GitHub", project.githubUrl],
              ["LinkedIn post", project.linkedinUrl],
            ].map(
              ([label, url]) =>
                url && (
                  <a
                    key={label}
                    className="jump"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} ↗
                  </a>
                ),
            )}
          </div>
          <Link className="action primary mt-7" href="/contact">
            Discuss a similar project
          </Link>
        </div>
      </div>
      {project.images.slice(1).map((image) => (
        <Image
          key={image.id}
          unoptimized
          className="mt-8 h-auto w-full rounded-lg"
          src={image.url}
          width={image.width}
          height={image.height}
          alt={image.alt}
        />
      ))}
    </article>
  );
}
