import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { FAQ } from "@/components/public/faq";
import { Journal } from "@/components/public/business/editorial";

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
      <Journal listing />
      <FAQ />
      <ContactCtaSection />
    </>
  );
}
