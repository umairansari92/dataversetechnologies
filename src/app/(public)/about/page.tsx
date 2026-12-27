import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHero } from "@/components/public/page-hero";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildPageMetadata } from "@/lib/seo";
import { companyValuePillars, serviceDivisions, siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "About DataVerse Technologies",
  description:
    "Learn about DataVerse Technologies—a founder-led digital solutions company in Pakistan delivering web development, AI solutions, and business automation worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DataVerse Technologies"
        title="Practical Technology Built to Solve Real Business Problems."
        description={`${siteConfig.coreMessage} Operating from ${siteConfig.founder.location}, we partner with organizations through remote, contract, and project-based engagements.`}
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Meet the Founder"
        secondaryCtaHref="/founder"
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="Founder-Led Focus, Without Agency Bloat"
                tone="light"
              />
              <p className="text-ink-secondary text-base leading-relaxed">
                DataVerse Technologies is led by{" "}
                <strong className="text-ink-primary font-semibold">
                  {siteConfig.founder.name}
                </strong>
                . Rather than positioning ourselves as an oversized software house with
                layers of account managers, we work directly with clients to diagnose
                operational problems and engineer clean, dependable software.
              </p>
              <p className="text-ink-secondary text-base leading-relaxed">
                When a project requires broader collaboration, we coordinate specialist
                delivery while maintaining single-point technical accountability, clear
                documentation, and maintainable code.
              </p>
            </div>

            <div className="bg-surface-light border-border-light space-y-5 rounded-lg border p-8 lg:col-span-6">
              <h2 className="font-display text-ink-primary text-xl font-bold">
                How We Engage With Clients
              </h2>
              <ul className="space-y-3 text-sm">
                {[
                  "International freelance and remote software engagements",
                  "Contract-based engineering and technical partnerships",
                  "Project-based web, AI, and automation delivery",
                  "Custom business software scoped around real operational needs",
                ].map((engagementModel) => (
                  <li key={engagementModel} className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-brand-blue mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-ink-secondary">{engagementModel}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/process"
                  className={getButtonClassName({
                    variant: "outlineLight",
                    size: "sm",
                  })}
                >
                  <span>See Our Delivery Process</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface-subtle text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Working Philosophy"
            title="Principles Behind Every Build"
            description="Our engineering and business approach prioritizes clarity, security, and long-term maintainability."
            tone="light"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {companyValuePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-surface-light border-border-light rounded-lg border p-6"
              >
                <h3 className="font-display text-ink-primary text-lg font-semibold">
                  {pillar.title}
                </h3>
                <p className="text-ink-secondary mt-2.5 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-navy border-b border-white/10 py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Three Focused Service Divisions"
              description="Web Development, AI Solutions, and Business Automation—each structured around practical business outcomes."
              tone="dark"
            />
            <Link
              href="/services"
              className={getButtonClassName({ variant: "outline", size: "md" })}
            >
              Explore All Services
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {serviceDivisions.map((division) => (
              <div
                key={division.id}
                className="bg-brand-midnight/60 rounded-lg border border-white/10 p-6"
              >
                <span className="text-brand-sky font-mono text-xs font-semibold">
                  Division {division.number}
                </span>
                <h3 className="font-display text-brand-white mt-2 text-xl font-semibold">
                  {division.title}
                </h3>
                <p className="text-brand-slate mt-2.5 text-sm leading-relaxed">
                  {division.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}
