import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { FAQ } from "@/components/public/faq";
import { publishedInsights } from "@/lib/public-content";

export const metadata = buildPageMetadata({
  title: "Insights & Practical Guides",
  description:
    "Practical insights on web modernization, AI solutions, and business process automation from DataVerse Technologies.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Before you start a project."
        description="Use these questions to decide where to begin, what to share with a developer and which parts of your workflow to keep in human hands."
      >
        <div className="actions">
          <Link href="/process" className="action primary">
            Plan a project
          </Link>
          <Link className="action" href="/services">
            Explore services
          </Link>
        </div>
      </PageHero>
      {publishedInsights.length > 0 && (
        <section className="band indigo">
          <div className="frame">
            {publishedInsights.map((article) => (
              <article key={article.slug}>
                <p className="lens">{article.category}</p>
                <h2 className="heading">{article.title}</h2>
                <p className="lead">{article.excerpt}</p>
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </article>
            ))}
          </div>
        </section>
      )}
      <FAQ />
      <ContactCtaSection />
    </>
  );
}
