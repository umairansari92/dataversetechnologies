import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { guides } from "@/lib/guides";
import { sectors } from "@/lib/markets";
import styles from "./editorial.module.css";
const principles = [
  [
    "Direct access",
    "You work with Umair, the founder, from the first call through launch.",
  ],
  [
    "Software that fits",
    "We follow an actual task with your team before deciding what to build or keep.",
  ],
  [
    "Visible progress",
    "Review working screens at agreed milestones. Scope and cost changes come to you first.",
  ],
  [
    "Room to grow",
    "We separate features and document how they connect so a new integration needn’t mean a rebuild.",
  ],
  [
    "Help after launch",
    "Choose a handover for your team or arrange continued maintenance and updates.",
  ],
];
export function Why() {
  return (
    <section className={styles.band} id="about">
      <div className={"frame " + styles.split}>
        <div>
          <p className="lens">Why DataVerse</p>
          <h2 className="heading">Work directly with the person building it.</h2>
          <Link href="/founder" className="jump mt-6">
            Meet Umair <ArrowUpRight />
          </Link>
        </div>
        <dl>
          {principles.map(([title, description]) => (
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
export function Industries() {
  return (
    <section id="industries" className={"frame " + styles.industries}>
      <h2 className="heading">Industries we serve</h2>
      <div>
        {sectors.map(({ title, description, id }) => (
          <Link href={"/industries#" + id} key={id}>
            <h3>
              {title} <ArrowUpRight size={19} />
            </h3>
            <p>{description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Journal({ listing = false }: { listing?: boolean }) {
  const [lead, ...other] = guides;
  return (
    <section className={styles.band} id="insights">
      <div className={"frame " + styles.journal}>
        <div className={styles.sectionhead}>
          <h2 className="heading">{listing ? "Latest guides" : "Insights"}</h2>
          {!listing && (
            <Link href="/insights" className="jump">
              All articles <ArrowUpRight />
            </Link>
          )}
        </div>
        <div className={styles.split}>
          <Link href={"/insights/" + lead.slug} className={styles.lead}>
            <p className="lens">{lead.category}</p>
            <h3>{lead.title}</h3>
            <p>{lead.intro}</p>
            <span className="jump">
              Read guide <ArrowUpRight />
            </span>
          </Link>
          <div>
            {other.map((article) => (
              <Link
                key={article.slug}
                className={styles.story}
                href={"/insights/" + article.slug}
              >
                <span>{article.category}</span>
                <h3>{article.title}</h3>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Closing() {
  return (
    <section id="contact" className={"frame " + styles.closing}>
      <div>
        <h2 className="heading">
          Have a project in mind? <br />
          Let&apos;s build something meaningful.
        </h2>
        <p className="lead">
          Tell us about your business challenges and goals. Let&apos;s explore how
          technology can help.
        </p>
      </div>
      <Link className="action primary" href="/contact">
        Start Your Project <ArrowUpRight />
      </Link>
    </section>
  );
}
