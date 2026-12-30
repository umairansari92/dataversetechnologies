import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceDivisions } from "@/lib/site-config";
import { HeroMotion } from "./home/hero-motion";
import styles from "./business/services.module.css";

const outcomes = {
  "web-development":
    "For businesses that have outgrown a basic site or a shared spreadsheet. We build online stores, customer portals and SaaS products where people can place orders, manage accounts and track progress.",
  "ai-solutions":
    "Give busy support teams a website or WhatsApp assistant that answers routine questions from approved guides and passes exceptions to a person.",
  "business-automation":
    "For teams chasing updates across several tools. Connect forms, email and customer records so every lead has an owner and a next step.",
};
export function ServicesSection() {
  return (
    <section
      className={"frame " + styles.section}
      id="services"
      aria-labelledby="services-heading"
    >
      <div className={styles.heading}>
        <h2 id="services-heading" className="heading">
          What we do
        </h2>
        <Link className="jump" href="/services">
          All services <ArrowUpRight />
        </Link>
      </div>
      <div className={styles.spread}>
        {serviceDivisions.map((division) => (
          <article className="reveal" id={"division-" + division.id} key={division.id}>
            <div className={styles.model}>
              <HeroMotion name={division.id} />
            </div>
            <div>
              <h3>{division.title}</h3>
              <p>{outcomes[division.id]}</p>
              <Link href={"/services#division-" + division.id} className="jump">
                Explore {division.title} <ArrowUpRight />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
