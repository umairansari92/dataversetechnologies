import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { companyValuePillars, siteConfig } from "@/lib/site-config";

export function CompanyIntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-brand-white text-ink-primary border-border-light scroll-mt-18 border-b py-20 sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-6">
            <SectionHeading
              id="about-heading"
              eyebrow="About DataVerse Technologies"
              title="Technology Built Around Real Business Problems."
              description={siteConfig.coreMessage}
              tone="light"
            />
            <p className="text-ink-secondary max-w-xl text-base leading-relaxed">
              Founded by{" "}
              <strong className="text-ink-primary font-semibold">
                {siteConfig.founder.name}
              </strong>{" "}
              and operating from {siteConfig.founder.location}, DataVerse Technologies
              partners with businesses through remote, contract, and project-based
              engagements — bringing practical engineering without agency bloat.
            </p>
          </div>

          <div className="grid gap-5 lg:col-span-6">
            {companyValuePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-surface-light border-border-light rounded-lg border p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-brand-blue mt-0.5 h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <h3 className="font-display text-ink-primary text-lg font-semibold">
                      {pillar.title}
                    </h3>
                    <p className="text-ink-secondary text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
