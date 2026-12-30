import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { ServiceSlug } from "@/lib/site-config";
import styles from "./services.module.css";

const challenges: readonly [string, string, ServiceSlug][] = [
  [
    "Visitors leave without getting in touch",
    "Give visitors a clear route from a service page to a short quote form. Test that journey on a phone before launch.",
    "website-development",
  ],
  [
    "We enter the same information twice",
    "Connect your order form to inventory and invoicing. Staff can review exceptions instead of copying every order.",
    "business-automation",
  ],
  [
    "Our systems disagree about order status",
    "Sync changes between your store and customer records so support can check the latest update in one place.",
    "ai-integration",
  ],
  [
    "Our team answers the same questions all day",
    "Use an assistant for delivery times, product details and return policies, with a handoff to staff for unusual requests.",
    "ai-chatbots-agents",
  ],
  [
    "Potential customers slip through the cracks",
    "Assign each inquiry to a team member and remind them when a reply is overdue.",
    "business-automation",
  ],
  [
    "Only one person knows where the files are",
    "Replace personal spreadsheets with a shared workspace where staff can find the right version and see who changed it.",
    "business-management-software",
  ],
];
export function Challenges() {
  return (
    <section className={styles.background} id="solutions">
      <div className={"frame " + styles.challenge}>
        <div className={styles.photo}>
          <Image alt="" src="/home/owner.webp" width={623} height={623} unoptimized />
        </div>
        <div className={styles.answers}>
          <h2 className="heading">Business problems we solve</h2>
          {challenges.map(([question, answer, service], index) => (
            <details key={question} name="challenges" open={index === 0}>
              <summary>
                {question}
                <Plus aria-hidden="true" size={19} />
              </summary>
              <p>{answer}</p>
              <Link className="jump" href={"/services/" + service}>
                Explore the solution
              </Link>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
