import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceDivisions, type ServiceDivisionId } from "@/lib/site-config";
import { workingAgreement } from "@/lib/public-content";
import styles from "./company-intro-section.module.css";

const examples: Record<ServiceDivisionId, string> = {
  "web-development":
    "We design business websites, online stores, and subscription apps. A customer portal can give buyers a place to review quotes, approve orders, and check delivery dates.",
  "ai-solutions":
    "We build assistants that answer questions using your policies and product information. When a request needs a judgment call, the assistant passes it to your staff.",
  "business-automation":
    "We connect your forms, inbox, and sales tools so each new inquiry reaches the right person, with a reminder to follow up if it’s still open.",
};

export function CompanyIntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={"frame " + styles.company}
    >
      <div className={styles.overview}>
        <h2 id="about-heading" className="heading">
          What we build
        </h2>
        <p className="lead">
          DataVerse Technologies is a software development company based in Karachi,
          Pakistan. We work with startups launching their first product, established
          businesses updating older systems, and digital agencies looking for a
          development partner. We take on projects in Pakistan and worldwide.
        </p>
      </div>
      <div className={styles.services}>
        {serviceDivisions.map(({ id, title }) => (
          <div key={id}>
            <h3 className="subheading">
              <Link href={"/services#division-" + id}>
                {title} <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </h3>
            <p>{examples[id]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WorkingAgreement() {
  return (
    <section
      className={styles.agreement}
      id="working-together"
      aria-labelledby="working-heading"
    >
      <div className="frame split">
        <div>
          <p className="lens">How we work</p>
          <h2 id="working-heading" className="heading">
            What you can expect
          </h2>
          <p className="lead">
            Before we quote a project, we walk through a real task with the people who
            do it. That helps us decide what to keep, what to change, and whether your
            current tools can do the job.
          </p>
          <Link className="jump mt-5" href="/process">
            See the full process <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <dl>
          {workingAgreement.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
