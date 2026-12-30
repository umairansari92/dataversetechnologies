import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, featuredProjects, type Project } from "@/lib/projects";
import styles from "./work.module.css";

export function ProjectCover({ project }: { project: Project }) {
  return (
    <div className={styles.cover}>
      {project.image ? (
        <Image
          width={980}
          height={484}
          src={"/work/" + project.image + ".webp"}
          alt={project.alt ?? ""}
          unoptimized
        />
      ) : (
        <div className={styles.typeset}>
          <strong>{project.title}</strong>
          <span>{project.category}</span>
        </div>
      )}
    </div>
  );
}
export function Work({ all = false }: { all?: boolean }) {
  const selected = all ? projects : featuredProjects(projects);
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
        {selected.map((project) => (
          <article key={project.slug} className="reveal">
            <ProjectCover project={project} />
            <p className={styles.category}>{project.category}</p>
            <h3>{project.title}</h3>
            <p className={styles.summary}>{project.summary}</p>
            <p className={styles.status}>{project.status}</p>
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
    </section>
  );
}
