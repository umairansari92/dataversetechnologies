import { CheckCircle2 } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { processPhases } from "@/lib/public-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Development Process",
  description:
    "How DataVerse Technologies delivers software—from discovery and solution design to development, security verification, deployment, and ongoing support.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Delivery Process"
        title="Structured Execution From Discovery to Launch."
        description="A transparent, four-stage workflow designed to keep scope clear, communication direct, and engineering quality verifiable at every step."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <div className="space-y-8">
            {processPhases.map((phase) => (
              <article
                key={phase.stepNumber}
                className="bg-surface-light border-border-light grid gap-8 rounded-lg border p-8 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-5">
                  <span className="text-brand-blue font-display text-sm font-bold tracking-wider">
                    STAGE {phase.stepNumber}
                  </span>
                  <h2 className="font-display text-ink-primary text-2xl font-bold">
                    {phase.title}
                  </h2>
                  <p className="text-ink-secondary text-sm leading-relaxed sm:text-base">
                    {phase.summary}
                  </p>
                </div>

                <div className="space-y-5 lg:col-span-7">
                  <div className="bg-surface-subtle border-border-light rounded-md border p-4">
                    <h3 className="text-ink-primary text-xs font-semibold tracking-wider uppercase">
                      Collaboration &amp; Communication
                    </h3>
                    <p className="text-ink-secondary mt-1.5 text-sm leading-relaxed">
                      {phase.clientCollaboration}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-ink-primary text-xs font-semibold tracking-wider uppercase">
                      Key Deliverables &amp; Checks
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {phase.keyOutputs.map((output) => (
                        <li key={output} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className="text-brand-blue mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-ink-primary">{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-navy border-b border-white/10 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Quality & Security Standards"
            title="Verification Built Into Every Stage"
            description="Testing and security are treated as continuous engineering responsibilities rather than last-minute launch checks."
            tone="dark"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Validation & Security Boundaries",
                description:
                  "Frontend validation supports usability while server-side validation and authorization act as the final security boundary.",
              },
              {
                title: "Responsive & Accessible UI",
                description:
                  "Layouts are checked across mobile, tablet, and desktop viewports with keyboard navigation and semantic HTML.",
              },
              {
                title: "Maintainable Handover",
                description:
                  "Clean TypeScript, clear module boundaries, and documented configuration so your platform remains easy to extend.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-brand-midnight/60 rounded-lg border border-white/10 p-6"
              >
                <h3 className="font-display text-brand-white text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="text-brand-slate mt-2 text-sm leading-relaxed">
                  {item.description}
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
