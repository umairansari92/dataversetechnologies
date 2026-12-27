import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import { CaseStudyCard } from "@/components/public/case-study-card";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHero } from "@/components/public/page-hero";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { publishedCaseStudies } from "@/lib/public-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Portfolio & Case Studies",
  description:
    "Explore verified project case studies from DataVerse Technologies across web development, AI solutions, and business automation.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const hasPublishedProjects = publishedCaseStudies.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Portfolio & Case Studies"
        title="Verified Work & Solution Architecture."
        description="We publish only verified projects with accurate scope, architecture, and real outcomes—never placeholder projects or invented metrics."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          {hasPublishedProjects ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {publishedCaseStudies.map((caseStudy) => (
                <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
              ))}
            </div>
          ) : (
            <div className="bg-surface-light border-border-light mx-auto max-w-3xl rounded-lg border p-8 text-center sm:p-12">
              <span
                aria-hidden="true"
                className="bg-brand-blue/10 text-brand-blue mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md"
              >
                <FolderKanban className="h-6 w-6" />
              </span>
              <h2 className="font-display text-ink-primary mt-5 text-2xl font-bold">
                Verified Case Studies Are Currently Under Review
              </h2>
              <p className="text-ink-secondary mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
                We are curating and verifying existing projects so every published case
                study presents accurate business problems, architecture, and real
                outcomes.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className={getButtonClassName({ variant: "primary", size: "md" })}
                >
                  <span>Request Relevant Work Samples</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className={getButtonClassName({
                    variant: "outlineLight",
                    size: "md",
                  })}
                >
                  Explore Capabilities
                </Link>
              </div>
            </div>
          )}
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}
