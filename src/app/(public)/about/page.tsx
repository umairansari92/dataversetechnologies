import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { CompanyIntroSection } from "@/components/public/company-intro-section";
import { IndustriesSection } from "@/components/public/industries-section";

export const metadata = buildPageMetadata({
  title: "About DataVerse Technologies",
  description:
    "Learn about DataVerse Technologies, a founder-led digital solutions company in Pakistan delivering web development, AI solutions, and business automation worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DataVerse"
        title="Software built around the way you work."
        description="DataVerse Technologies is a founder-led software company in Karachi, Pakistan. We build websites, AI assistants and business systems for teams around the world."
        model="ribbon"
      >
        <div className="actions">
          <Link className="action primary" href="/founder">
            Meet Umair
          </Link>
          <Link className="action" href="/process">
            See our process
          </Link>
        </div>
      </PageHero>
      <CompanyIntroSection />
      <IndustriesSection />
      <ContactCtaSection />
    </>
  );
}
