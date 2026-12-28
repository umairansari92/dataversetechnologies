import { LayoutGrid } from "lucide-react";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { HeroMotion } from "./home/hero-motion";
import { ProjectBrief } from "./home/project-brief";
import styles from "./home/hero.module.css";

export function HeroSection() {
  const words = siteConfig.heroHeadline.split(" ");
  return (
    <section
      aria-labelledby="hero-heading"
      className={cn(styles.hero, "bg-brand-midnight text-brand-white")}
    >
      <Container className="px-[5.5%] lg:px-8">
        <HeroMotion>
          <h1 className={styles.headline} id="hero-heading">
            <span>{words.slice(0, 3).join(" ")} </span>
            <span>{words.slice(3, 6).join(" ")} </span>
            <span className={styles.accent}>{words.slice(6).join(" ")}</span>
          </h1>
          <p className="mt-5 max-w-[29rem] text-base leading-relaxed tracking-[-.02em] text-slate-300 lg:mt-6 lg:text-lg">
            We build websites, AI agents, and custom software so your customers can book
            visits, track orders, and get answers after hours.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3 lg:mt-8">
            <ProjectBrief />
            <a
              href="#work"
              className={getButtonClassName({
                variant: "outline",
                size: "lg",
                className:
                  "rounded-xl px-2 text-sm tracking-tight min-[380px]:px-4 min-[380px]:tracking-normal lg:px-5 lg:text-base",
              })}
            >
              <LayoutGrid
                size={17}
                aria-hidden="true"
                className="hidden min-[405px]:block"
              />
              Explore Our Work
            </a>
          </div>
        </HeroMotion>
      </Container>
    </section>
  );
}
