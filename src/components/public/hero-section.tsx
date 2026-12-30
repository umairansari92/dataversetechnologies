import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { HeroMotion } from "./home/hero-motion";
import styles from "./business/intro.module.css";

export function HeroSection() {
  const [opening, growth, lead] = siteConfig.heroHeadline.split(". ");
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={"frame " + styles.composition}>
          <div className={styles.copy}>
            <p className="lens enter">Founder-led digital solutions company</p>
            <h1 id="hero-heading" className="enter">
              {opening}.<br />
              {growth}. <span>{lead}</span>
            </h1>
            <p className="lead enter">{siteConfig.heroSupportingText}</p>
            <div className="actions enter">
              <Link className="action primary" href="/services">
                Explore Our Services <ArrowRight size={17} />
              </Link>
              <Link className="action" href="/contact">
                Start a Project <ArrowUpRight size={17} />
              </Link>
            </div>
            <p className={styles.reach}>
              Karachi, Pakistan <span aria-hidden="true">·</span> Working worldwide
            </p>
          </div>
          <div className={styles.art}>
            <HeroMotion name="world" />
          </div>
        </div>
      </section>
      <section className={"frame " + styles.proof} aria-label="Project experience">
        <div>
          <span>AI and software</span>
          <Link href="/portfolio/cvifypro">Resume tools for CVifyPro</Link>
        </div>
        <div>
          <span>Business applications</span>
          <Link href="/portfolio/edu-liaquatabad">
            School records for Edu Liaquatabad
          </Link>
        </div>
        <div>
          <span>Technologies we use</span>
          <p>React · Next.js · Node.js · MongoDB</p>
        </div>
      </section>
    </>
  );
}
