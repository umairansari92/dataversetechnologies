import Link from "next/link";
import { ArrowUpRight, Route, MessagesSquare, Braces } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import styles from "./sections.module.css";

const reasons = [
  {
    icon: Route,
    title: "Start with the work",
    body: "Walk us through the last order that went wrong. We’ll trace where the customer got stuck and decide what to fix first.",
  },
  {
    icon: MessagesSquare,
    title: "Keep people in control",
    body: "Your team decides which questions AI can answer, which records it can read and when a person takes over.",
  },
  {
    icon: Braces,
    title: "Make changes easier",
    body: "We connect the systems you already use and document how they fit together, so a new service or policy doesn’t mean starting again.",
  },
];
export function CompanyIntroSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="band indigo">
      <div className="frame split">
        <div>
          <p className="lens">Why DataVerse</p>
          <h2 id="about-heading" className="heading">
            Work directly with the developer.
          </h2>
          <p className="lead">
            From the first sketch to launch, you’ll work with {siteConfig.founder.name},
            the founder of DataVerse Technologies.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6">
            <Link className="jump" href="/founder">
              Meet Umair <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/about" className="jump">
              About us <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <ul className={styles.story}>
          {reasons.map(({ icon: Icon, title, body }) => (
            <li className="reveal" key={title}>
              <Icon aria-hidden="true" />
              <div>
                <h3 className="subheading">{title}</h3>
                <p className="lead">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
