import { headers } from "next/headers";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/public/hero-section";
import { ServicesSection } from "@/components/public/services-section";
import { Challenges } from "@/components/public/business/challenges";
import { FeaturedWork } from "@/components/public/business/work";
import {
  Why,
  Industries,
  Journal,
  Closing,
} from "@/components/public/business/editorial";
import { ProcessSection } from "@/components/public/process-section";
import { siteConfig } from "@/lib/site-config";
export const metadata = {
  ...buildPageMetadata({
    title: "Web Development, AI & Automation",
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: siteConfig.name + " | " + siteConfig.positioning },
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

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const structured = JSON.stringify(buildOrganizationStructuredData()).replaceAll(
    "<",
    "\\u003c",
  );
  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: structured }}
      />
      <HeroSection />
      <ServicesSection />
      <Challenges />
      <FeaturedWork />
      <Why />
      <ProcessSection />
      <Industries />
      <Journal />
      <Closing />
    </>
  );
}
