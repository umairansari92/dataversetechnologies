import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import styles from "./founder-note.module.css";

export function FounderNote() {
  const { name, role } = siteConfig.founder;
  return (
    <aside id="ceo-message" className={styles.note} aria-label="A message from our CEO">
      <div className={"frame " + styles.inner}>
        <div className={styles.byline}>
          <Image
            src="/home/umair.webp"
            width={440}
            height={566}
            unoptimized
            alt={`Portrait of ${name}`}
          />
          <div>
            <strong>{name}</strong>
            <span>{role}</span>
          </div>
        </div>
        <p>
          I started DataVerse so business owners could come to us with a problem, even
          if they weren’t sure what to build. Figuring that out together is part of our
          job.
        </p>
      </div>
    </aside>
  );
}
