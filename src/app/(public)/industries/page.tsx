import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHero } from "@/components/public/page-hero";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { industryDetails } from "@/lib/public-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Industries We Support",
  description:
    "Explore the business segments DataVerse Technologies supports across startups, SMBs, educational institutions, e-commerce, service firms, and agencies.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries & Business Segments"
        title="Digital Solutions Tailored to How Your Industry Operates."
        description="We support a focused range of business segments—adapting our web development, AI, and automation capabilities to the practical realities of each sector."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {industryDetails.map((industry) => (
              <article
                key={industry.id}
                className="bg-surface-light border-border-light flex flex-col justify-between rounded-lg border p-8"
              >
                <div className="space-y-4">
                  <h2 className="font-display text-ink-primary text-2xl font-bold">
                    {industry.title}
                  </h2>
                  <p className="text-ink-secondary text-sm leading-relaxed sm:text-base">
                    {industry.summary}
                  </p>

                  <div className="border-border-light space-y-2 border-t pt-4">
                    <h3 className="text-ink-primary text-xs font-semibold tracking-wider uppercase">
                      Common Operational Challenges
                    </h3>
                    <ul className="space-y-1.5 text-sm">
                      {industry.commonChallenges.map((challenge) => (
                        <li
                          key={challenge}
                          className="text-ink-secondary leading-relaxed"
                        >
                          • {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-border-light space-y-2 border-t pt-4">
                    <h3 className="text-brand-blue text-xs font-semibold tracking-wider uppercase">
                      Relevant Capabilities
                    </h3>
                    <ul className="flex flex-wrap gap-2 pt-1">
                      {industry.relevantSolutions.map((solution) => (
                        <li
                          key={solution}
                          className="bg-surface-subtle text-ink-primary rounded px-2.5 py-1 text-xs font-medium"
                        >
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-surface-subtle border-border-light mt-12 flex flex-col items-start justify-between gap-4 rounded-lg border p-6 sm:flex-row sm:items-center">
            <p className="text-ink-secondary text-sm">
              Not sure which combination of web, AI, or automation fits your team?
            </p>
            <Link
              href="/contact"
              className={getButtonClassName({ variant: "primary", size: "sm" })}
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}
