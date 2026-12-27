import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHero } from "@/components/public/page-hero";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { publishedInsights } from "@/lib/public-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Insights & Practical Guides",
  description:
    "Practical insights on web modernization, AI solutions, and business process automation from DataVerse Technologies.",
  path: "/insights",
});

export default function InsightsPage() {
  const hasPublishedArticles = publishedInsights.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical Perspectives on Web, AI & Automation."
        description="Helpful, engineering-led articles on solving real business problems through modern web platforms, practical AI, and workflow automation."
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          {hasPublishedArticles ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {publishedInsights.map((article) => (
                <article
                  key={article.slug}
                  className="bg-surface-light border-border-light rounded-lg border p-6"
                >
                  <p className="text-brand-blue text-xs font-semibold uppercase">
                    {article.category}
                  </p>
                  <h2 className="font-display text-ink-primary mt-2 text-xl font-bold">
                    {article.title}
                  </h2>
                  <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
                    {article.excerpt}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface-light border-border-light mx-auto max-w-3xl rounded-lg border p-8 text-center sm:p-12">
              <span
                aria-hidden="true"
                className="bg-brand-blue/10 text-brand-blue mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md"
              >
                <BookOpen className="h-6 w-6" />
              </span>
              <h2 className="font-display text-ink-primary mt-5 text-2xl font-bold">
                Insights Are Coming Soon
              </h2>
              <p className="text-ink-secondary mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
                We publish only original, thoroughly reviewed guides—never filler
                articles. In the meantime, explore our services or reach out directly to
                discuss a challenge.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className={getButtonClassName({ variant: "primary", size: "md" })}
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className={getButtonClassName({
                    variant: "outlineLight",
                    size: "md",
                  })}
                >
                  Contact Us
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
