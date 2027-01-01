import Link from "next/link";
import { ProjectCover } from "./project-cover";
import { ArrowUpRight } from "lucide-react";
import { publishedProjects } from "@/server/services/portfolio";
import styles from "./work.module.css";

export async function Work({
  all = false,
  page = 1,
}: {
  all?: boolean;
  page?: number;
}) {
  const { selected, more } = await publishedProjects(all, page).catch(() => {
    console.error(JSON.stringify({ event: "portfolio.unavailable" }));
    return { selected: [], more: false };
  });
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
      {!selected.length && (
        <p className="lead">
          No projects to display here yet.{" "}
          <Link href="/interactive-demos" className="underline">
            Explore interactive demos
          </Link>
        </p>
      )}
      <div className={styles.projects}>
        {selected.map((project) => (
          <article key={project.slug} className="reveal">
            <ProjectCover project={project} />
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
          </article>
        ))}
      </div>
      {all && (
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
