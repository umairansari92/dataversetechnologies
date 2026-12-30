"use client";

import Link from "next/link";
import { ProjectBrief } from "../home/project-brief";
import { useState } from "react";
import { AppWindow, Blocks, Bot, Cloud, RotateCcw, ShieldCheck } from "lucide-react";
import { SalesDashboard } from "./sales-dashboard";
import { AutomationDemo, ChatbotDemo } from "./assistant-demos";
import { SubscriptionDemo } from "./subscription-demo";
import styles from "./demos.module.css";

const examples = [
  {
    id: "web",
    division: "web-development",
    invitation: "Need a custom web application?",
    label: "Web Applications",
    icon: AppWindow,
    Demo: SalesDashboard,
    benefit:
      "See which plans bring in the most revenue without combining reports by hand.",
  },
  {
    id: "automation",
    division: "business-automation",
    invitation: "Which task would you like to automate?",
    label: "AI Automation",
    icon: Blocks,
    Demo: AutomationDemo,
    benefit:
      "Give each inquiry an owner and a draft reply so your team can focus on the decision.",
  },
  {
    id: "chatbot",
    division: "ai-solutions",
    invitation: "Need a chatbot that knows your business?",
    label: "Chatbot Development",
    icon: Bot,
    Demo: ChatbotDemo,
    benefit:
      "Answer common product questions immediately and help visitors choose the right service.",
  },
  {
    id: "saas",
    division: "web-development",
    invitation: "Ready to build your SaaS product?",
    label: "SaaS Development",
    icon: Cloud,
    Demo: SubscriptionDemo,
    benefit:
      "Let customers manage their plans, team size and billing without contacting support.",
  },
] as const;

export function BusinessDemos() {
  const [current, select] = useState<(typeof examples)[number]["id"]>("web");
  const [session, restart] = useState(0);
  const selected = examples.find((example) => example.id === current) ?? examples[0];
  return (
    <>
      <section className={styles.business} aria-label="Software demos">
        <noscript>Enable JavaScript to switch demos and try the controls.</noscript>
        <div className={styles.window}>
          <div className={styles.selector} role="group" aria-label="Choose a service">
            {examples.map(({ id, label, icon: Icon }) => (
              <button
                type="button"
                key={id}
                id={"choose-" + id}
                aria-pressed={current === id}
                aria-controls={"demo-" + id}
                onClick={() => select(id)}
              >
                <Icon aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          {examples.map(({ id, Demo, benefit }) => (
            <div
              key={id}
              id={"demo-" + id}
              role="region"
              aria-labelledby={"choose-" + id}
              hidden={current !== id}
            >
              <figure>
                <Demo key={session} />
                <figcaption className={styles.benefit}>
                  <span>For your business</span>
                  <p>{benefit}</p>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
        <div className={styles.note}>
          <span>
            <ShieldCheck aria-hidden="true" />
            Sample data only. No live AI, payments or external messages.
          </span>
          <button type="button" onClick={() => restart(session + 1)}>
            <RotateCcw aria-hidden="true" />
            Reset demos
          </button>
        </div>
      </section>
      <section className={styles.followUp} aria-labelledby="demo-inquiry">
        <div>
          <h2 id="demo-inquiry" className="subheading">
            {selected.invitation}
          </h2>
          <p>
            Work directly with Umair, founder of DataVerse Technologies in Karachi,
            Pakistan. We work with businesses worldwide on new projects and ongoing
            support.
          </p>
        </div>
        <div className={styles.contact}>
          <ProjectBrief placement="service" division={selected.division} />
          <Link className="jump" href="/contact">
            Other ways to contact us
          </Link>
        </div>
      </section>
    </>
  );
}
