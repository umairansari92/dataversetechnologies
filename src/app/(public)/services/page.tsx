import Link from "next/link";
import { ArrowRight, Bot, Globe, Workflow } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHero } from "@/components/public/page-hero";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo";
import { coreServices, serviceDivisions } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Services — Web Development, AI Solutions & Business Automation",
  description:
    "Explore DataVerse Technologies' three divisions and six core services across web development, AI chatbots and integration, and business process automation.",
  path: "/services",
});

const divisionIcons = {
  "web-development": Globe,
  "ai-solutions": Bot,
  "business-automation": Workflow,
} as const;

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Services Overview"
        title="Three Core Divisions. Six Practical Digital Solutions."
        description="We focus on business outcomes—helping organizations modernize their web presence, apply practical AI, and automate repetitive operations."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="How We Work"
        secondaryCtaHref="/process"
      />

      <section className="bg-surface-light text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <div className="space-y-16">
            {serviceDivisions.map((division) => {
              const DivisionIcon = divisionIcons[division.id];
              const divisionServices = coreServices.filter(
                (service) => service.divisionId === division.id,
              );

              return (
                <div
                  key={division.id}
                  id={`division-${division.id}`}
                  className="border-border-light scroll-mt-18 border-t pt-12 first:border-t-0 first:pt-0"
                >
                  <div className="grid gap-10 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-4">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="bg-brand-blue/10 text-brand-blue inline-flex h-10 w-10 items-center justify-center rounded-md"
                        >
                          <DivisionIcon className="h-5 w-5" />
                        </span>
                        <span className="text-brand-blue text-xs font-semibold tracking-[0.16em] uppercase">
                          Division {division.number}
                        </span>
                      </div>
                      <h2 className="font-display text-ink-primary text-2xl font-bold tracking-tight sm:text-3xl">
                        {division.title}
                      </h2>
                      <p className="text-ink-secondary text-sm leading-relaxed sm:text-base">
                        {division.description}
                      </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                      {divisionServices.map((service) => (
                        <article
                          key={service.id}
                          className="bg-brand-white border-border-light hover:border-brand-blue/40 flex flex-col justify-between rounded-lg border p-6 transition-colors duration-200"
                        >
                          <div className="space-y-3">
                            <span className="text-ink-secondary font-mono text-xs font-medium">
                              Service {service.number}
                            </span>
                            <h3 className="font-display text-ink-primary text-xl leading-snug font-semibold">
                              {service.title}
                            </h3>
                            <p className="text-ink-secondary text-sm leading-relaxed">
                              {service.summary}
                            </p>
                            <ul className="space-y-2 pt-2">
                              {service.businessOutcomes.map((outcome) => (
                                <li
                                  key={outcome}
                                  className="text-ink-primary flex items-center gap-2 text-xs font-medium"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="bg-brand-blue h-1.5 w-1.5 shrink-0 rounded-full"
                                  />
                                  <span>{outcome}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="border-border-light mt-6 border-t pt-4">
                            <Link
                              href={`/services/${service.slug}`}
                              className={getButtonClassName({
                                variant: "outlineLight",
                                size: "sm",
                                className: "w-full justify-between",
                              })}
                            >
                              <span>View Service Details</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}
