import Image from "next/image";
import type { ProjectView } from "@/lib/cms";
import styles from "./work.module.css";
export function ProjectCover({ project }: { project: ProjectView }) {
  return (
    <div className={styles.cover}>
      {project.images[0] ? (
        <Image
          width={980}
          height={484}
          src={project.images[0].url}
          alt={project.images[0].alt}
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
