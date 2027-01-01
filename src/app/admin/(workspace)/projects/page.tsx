import { Filters } from "@/components/admin/filters";
import Link from "next/link";
import Image from "next/image";
import { library } from "@/server/admin/projects";
import type { Search } from "@/server/admin/queries";
import { Pager, dateLabel, Status } from "@/components/admin/records";
import { ProjectActions } from "@/components/admin/project-editor";
export default async function Projects({ searchParams }: { searchParams: Search }) {
  const { rows, total, params, previews } = await library(searchParams);
  return (
    <>
      <div className="row">
        <h1>Projects</h1>
        <Link className="solid" href="/admin/projects/new">
          New project
        </Link>
      </div>
      <Filters params={params} projects />
      <section className="panel stack">
        {!rows.length && (
          <p className="empty">
            No projects to show. Save a draft to start your portfolio.
          </p>
        )}
        {previews.map(({ project, updatedAt, complete }) => (
          <article className="image-row" key={project.id}>
            {project.images[0] ? (
              <Image
                width={160}
                height={100}
                unoptimized
                src={project.images[0].url}
                alt={project.images[0].alt}
              />
            ) : (
              <div className="monogram">{project.title.slice(0, 2)}</div>
            )}
            <div className="stack">
              <div className="row">
                <h2>{project.title}</h2>
                <Status value={project.status} />
              </div>
              <div>
                <p>{project.tagline}</p>
                <small>
                  {project.isFeatured && "Featured · "}Updated {dateLabel(updatedAt)}
                </small>
              </div>
              {complete ? (
                <ProjectActions project={project} />
              ) : (
                <p role="alert">
                  Image delivery is unavailable. Check your media configuration.
                </p>
              )}
            </div>
          </article>
        ))}
        <Pager params={params} total={total} />
      </section>
    </>
  );
}
