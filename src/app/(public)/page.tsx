import type { Metadata } from "next";
import { CompanyIntroSection } from "@/components/public/company-intro-section";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { HeroSection } from "@/components/public/hero-section";
import { IndustriesSection } from "@/components/public/industries-section";
import { PortfolioPreviewSection } from "@/components/public/portfolio-preview-section";
import { ProcessSection } from "@/components/public/process-section";
import { ServicesSection } from "@/components/public/services-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — ${siteConfig.positioning}`,
  },
  description: siteConfig.description,
};

/**
 * Only verified, visible company facts are included in structured data.
 * No fabricated ratings, reviews, awards, or unconfirmed street addresses.
 */
function buildOrganizationStructuredData(): Record<string, unknown> {
  const organizationData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
    },
  };

  if (siteConfig.configuredUrl) {
    organizationData.url = siteConfig.configuredUrl;
  }

  return organizationData;
}

export default function HomePage() {
  const organizationStructuredData = JSON.stringify(
    buildOrganizationStructuredData(),
  ).replaceAll("<", "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: organizationStructuredData }}
      />
      <HeroSection />
      <CompanyIntroSection />
      <ServicesSection />
      <IndustriesSection />
      <ProcessSection />
      <PortfolioPreviewSection />
      <ContactCtaSection />
    </>
  );
}
