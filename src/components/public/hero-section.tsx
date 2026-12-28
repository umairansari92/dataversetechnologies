import {
  ArrowRight,
  CodeXml,
  BrainCircuit,
  Workflow,
  Layers,
  AppWindow,
  Globe2,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { HeroMotion } from "./home/hero-motion";
import { ProjectBrief } from "./home/project-brief";
import styles from "./home/hero.module.css";

const capabilities = [
  { label: "Web platforms", icon: AppWindow },
  { label: "Custom software", icon: CodeXml },
  { label: "AI integration", icon: BrainCircuit },
  { label: "Automation", icon: Workflow },
  { label: "SaaS products", icon: Layers },
];
export function HeroSection() {
  const words = siteConfig.heroHeadline.split(" ");
  return (
    <>
      <section aria-labelledby="hero-heading" className={styles.hero}>
        <div className={"frame " + styles.layout}>
          <div className={styles.copy}>
            <p className="lens enter">DataVerse Technologies</p>
            <h1 className="display" id="hero-heading">
              <span className="enter">{words.slice(0, 3).join(" ")} </span>
              <span className="enter">{words[3]} </span>
              <span className="aurora enter">{words.slice(4).join(" ")}</span>
            </h1>
            <p className="lead enter">{siteConfig.heroSupportingText}</p>
            <div className="actions enter">
              <a className="action primary" href="#services">
                Explore services <ArrowRight aria-hidden="true" />
              </a>
              <ProjectBrief />
            </div>
            <p className="mt-6 flex items-center gap-2.5 text-[.82rem] text-[var(--muted)]">
              <Globe2 size={15} aria-hidden="true" />
              Founder-led in Pakistan. Working worldwide.
            </p>
          </div>
          <div className={styles.visual}>
            <HeroMotion />
          </div>
        </div>
      </section>
      <div className={styles.strip}>
        <ul aria-label="Capabilities" className="frame">
          {capabilities.map(({ label, icon: Icon }) => (
            <li key={label}>
              <Icon aria-hidden="true" strokeWidth={1.5} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
