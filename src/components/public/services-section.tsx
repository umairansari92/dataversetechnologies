import { ArrowUpRight, Bot, Globe, Workflow } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { coreServices, serviceDivisions } from "@/lib/site-config";

const divisionIcons = {
  "web-development": Globe,
  "ai-solutions": Bot,
  "business-automation": Workflow,
} as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-surface-light text-ink-primary border-border-light scroll-mt-18 border-b py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow="Services & Capabilities"
            title="Three Divisions. Six Focused Solutions."
            description="Every service is scoped around measurable business outcomes — clearer customer journeys, faster enquiry handling, and reliable operations."
            tone="light"
          />
          <Link
            href="/services"
            className="text-brand-blue hover:text-brand-blue-hover focus-visible:ring-brand-blue inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <span>Explore all services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 space-y-12">
          {serviceDivisions.map((division) => {
            const DivisionIcon = divisionIcons[division.id];
            const divisionServices = coreServices.filter(
              (service) => service.divisionId === division.id,
            );

            return (
              <div
                key={division.id}
                id={`division-${division.id}`}
                className="border-border-light border-t pt-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="bg-brand-blue/10 text-brand-blue inline-flex h-9 w-9 items-center justify-center rounded-md"
                      >
                        <DivisionIcon className="h-4 w-4" />
                      </span>
                      <span className="text-brand-blue text-xs font-semibold tracking-[0.16em] uppercase">
                        Division {division.number}
                      </span>
                    </div>
                    <h3 className="font-display text-ink-primary text-2xl font-bold tracking-tight">
                      {division.title}
                    </h3>
                    <p className="text-ink-secondary text-sm leading-relaxed">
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
                            {service.number}
                          </span>
                          <h4 className="font-display text-ink-primary text-lg leading-snug font-semibold">
                            <Link
                              href={`/services/${service.slug}`}
                              className="hover:text-brand-blue focus-visible:ring-brand-blue rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                            >
                              {service.title}
                            </Link>
                          </h4>
                          <p className="text-ink-secondary text-sm leading-relaxed">
                            {service.summary}
                          </p>
                        </div>

                        <ul className="border-border-light mt-6 space-y-2 border-t pt-4">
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
  );
}
