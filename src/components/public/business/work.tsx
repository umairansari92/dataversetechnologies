import Link from "next/link";
import type { ProjectView } from "@/lib/cms";
import { ProjectCover } from "./project-cover";
import { ArrowUpRight } from "lucide-react";
import { publishedProjects } from "@/server/services/portfolio";
import styles from "./work.module.css";

export async function FeaturedWork() {
  const { selected } = await publishedProjects(false, 1);
  return <Work projects={selected} />;
}

export function Work({
  projects,
  page,
  more = false,
}: {
  projects: ProjectView[];
  page?: number;
  more?: boolean;
}) {
  if (!projects.length) return null;
  const all = page !== undefined;
  return (
    <section
      className={"frame " + styles.wrap}
      aria-labelledby="work-heading"
      id="work"
    >
      <div className={styles.title}>
        <h2 id="work-heading" className="heading">
          {all ? "Project library" : "Featured projects"}
        </h2>
        {!all && (
          <Link href="/portfolio" className="jump">
            View all projects <ArrowUpRight />
          </Link>
        )}
      </div>
      <div className={styles.projects}>
        {projects.map((project) => (
          <article key={project.slug} className="reveal">
            <ProjectCover project={project} />
            <div className={styles.details}>
              <p className={styles.category}>{project.category}</p>
              <h3>{project.title}</h3>
              <p className={styles.summary}>{project.tagline}</p>
              <p className={styles.status}>{project.kind}</p>
              <p className={styles.stack}>
                {project.technologies.slice(0, 2).join(" · ")}
              </p>
              <Link
                className="jump"
                href={"/portfolio/" + project.slug}
                aria-label={"View project, " + project.title}
              >
                View project <ArrowUpRight />
              </Link>
            </div>
          </article>
        ))}
      </div>
      {all && (page > 1 || more) && (
        <div className="actions">
          {page > 1 && (
            <Link className="action" href={"/portfolio?page=" + (page - 1) + "#work"}>
              Previous projects
            </Link>
          )}
          {more && (
            <Link className="action" href={"/portfolio?page=" + (page + 1) + "#work"}>
              More projects
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
