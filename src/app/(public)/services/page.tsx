import { buildPageMetadata } from "@/lib/seo";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { ServiceDirectory } from "@/components/public/services/service-directory";
import { ServicesHero } from "@/components/public/services/services-hero";

export const metadata = buildPageMetadata({
  title: "Web Development, AI Solutions & Business Automation Services",
  description:
    "Explore website development, AI agents and business automation. Compare six services and find the right fit for your next project.",
  path: "/services",
  noIndex: process.env.VERCEL_ENV === "preview",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <ServicesHero />
      <ServiceDirectory />
      <ContactCtaSection />
    </>
  );
}
