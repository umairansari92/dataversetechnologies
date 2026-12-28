import type { ReactNode } from "react";
import { HeroMotion } from "./home/hero-motion";
import type { ModelName } from "./home/animate-knot";
import styles from "./sections.module.css";

export function PageHero({
  eyebrow,
  title,
  description,
  model,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  model?: ModelName;
  children?: ReactNode;
}) {
  return (
    <section className={styles.banner}>
      <div className={"frame " + (model ? styles.illustrated : "")}>
        <div className="enter">
          <p className="lens">{eyebrow}</p>
          <h1 className="display max-w-[19ch]">{title}</h1>
          <p className="lead">{description}</p>
          {children}
        </div>
        {model && (
          <div className={styles.art}>
            <HeroMotion name={model} />
          </div>
        )}
      </div>
    </section>
  );
}
