import { buildPageMetadata } from "@/lib/seo";
import { ExperienceLab } from "@/components/public/services/experience-lab";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { ServiceDirectory } from "@/components/public/services/service-directory";
import { ServicesHero } from "@/components/public/services/services-hero";

export const metadata = buildPageMetadata({
  title: "Web Development, AI Solutions & Business Automation Services",
  description:
    "Compare six DataVerse services, from custom websites to AI agents and business software. Try a sample booking to see how the tools work together.",
  path: "/services",
  noIndex: process.env.VERCEL_ENV === "preview",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <ServicesHero />
      <ServiceDirectory />
      <ExperienceLab />
      <ContactCtaSection />
    </>
  );
}
