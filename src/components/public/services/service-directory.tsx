import Link from "next/link";
import { ArrowUpRight, PanelsTopLeft, MessagesSquare, Workflow } from "lucide-react";
import { Container } from "@/components/ui/container";
import { coreServices, serviceDivisions, type ServiceSlug } from "@/lib/site-config";
import { StudioExample, StudioVisitProvider } from "./studio-example";
import styles from "./services.module.css";

const divisions = {
  "web-development": {
    icon: PanelsTopLeft,
    description:
      "Give customers a place to check availability, book a visit or manage an order from their phone.",
  },
  "ai-solutions": {
    icon: MessagesSquare,
    description:
      "Answer routine questions using your own policies and records. Pass exceptions to a person with the conversation attached.",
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
    <div className="bg-brand-white text-ink-primary">
      <Container className="px-[5.5%] lg:px-8">
        <StudioVisitProvider>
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
                    className="text-brand-blue mb-4 flex items-center gap-3"
                    aria-hidden="true"
                  >
                    <DivisionIcon size={24} strokeWidth={1.65} />
                    <span className="h-px w-8 bg-blue-300" />
                    <span className="font-mono text-sm">{division.number}</span>
                  </div>
                  <h2
                    id={headingId}
                    className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-[-.055em]"
                  >
                    {division.title}
                  </h2>
                  <p className="text-ink-secondary mt-4 max-w-lg leading-relaxed lg:text-lg">
                    {description}
                  </p>
                  <ul className="mt-8 divide-y divide-slate-300 border-t border-slate-300">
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
                            <p className="text-ink-secondary mt-1 text-[0.95rem] leading-relaxed">
                              {serviceExamples[service.slug]}
                            </p>
                            <ArrowUpRight size={22} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
                <StudioExample division={division.id} />
              </section>
            );
          })}
        </StudioVisitProvider>
      </Container>
    </div>
  );
}
