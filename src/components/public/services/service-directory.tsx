import Link from "next/link";
import { ArrowUpRight, PanelsTopLeft, MessagesSquare, Workflow } from "lucide-react";

import { coreServices, serviceDivisions, type ServiceSlug } from "@/lib/site-config";
import { HeroMotion } from "../home/hero-motion";
import { ProjectBrief } from "../home/project-brief";
import styles from "./services.module.css";

const divisions = {
  "web-development": {
    icon: PanelsTopLeft,
    description:
      "Replace a phone queue with a website, a customer portal or a SaaS platform where people can book a visit and check an order from their phone.",
  },
  "ai-solutions": {
    icon: MessagesSquare,
    description:
      "Give customers an AI assistant that can look up an order, explain your return policy and pass exceptions to a person with the conversation attached.",
  },
  "business-automation": {
    icon: Workflow,
    description:
      "Connect the steps that follow a booking or sale so your team can stop copying details between calendars, inboxes and spreadsheets.",
  },
};

const serviceExamples: Record<ServiceSlug, string> = {
  "website-development": "Launch a new site or make an existing one easier to use.",
  "custom-web-applications":
    "Build a booking system, customer portal or online workspace.",
  "ai-chatbots-agents": "Help visitors compare options and request a booking.",
  "ai-integration": "Give your assistant access to approved product and order details.",
  "business-automation": "Route new inquiries and schedule follow-ups automatically.",
  "business-management-software":
    "Keep stock, orders and staff assignments in one place.",
};

export function ServiceDirectory() {
  return (
    <div className="frame">
      {serviceDivisions.map((division) => {
        const { icon: DivisionIcon, description } = divisions[division.id];
        const headingId = division.id + "-heading";
        return (
          <section
            key={division.id}
            id={"division-" + division.id}
            aria-labelledby={headingId}
            className={styles.division}
          >
            <div>
              <div
                className="text-accent mb-4 flex items-center gap-3"
                aria-hidden="true"
              >
                <DivisionIcon size={24} strokeWidth={1.65} />
                <span className="bg-accent h-px w-8" />
                <span className="font-mono text-sm">{division.number}</span>
              </div>
              <h2 id={headingId} className="heading reveal">
                {division.title}
              </h2>
              <p className="text-detail mt-4 max-w-lg leading-relaxed lg:text-lg">
                {description}
              </p>
              <ul className="divide-foreground/15 border-foreground/15 mt-8 mb-6 divide-y border-y">
                {coreServices
                  .filter((service) => service.divisionId === division.id)
                  .map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={"/services/" + service.slug}
                        className={styles.serviceLink}
                      >
                        <h3 className="text-lg leading-snug font-bold tracking-tight sm:text-xl">
                          {service.title}
                        </h3>
                        <p className="text-detail mt-1 text-[0.95rem] leading-relaxed">
                          {serviceExamples[service.slug]}
                        </p>
                        <ArrowUpRight size={22} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
              </ul>
              <ProjectBrief placement="service" division={division.id} />
            </div>
            <div className={styles.sculpture}>
              <HeroMotion name={division.id} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
