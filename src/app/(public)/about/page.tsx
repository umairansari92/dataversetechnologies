import {
  CompanyIntroSection,
  WorkingAgreement,
} from "@/components/public/company-intro-section";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { FounderNote } from "@/components/public/founder-note";
import { IndustriesSection } from "@/components/public/industries-section";
import { PageHero } from "@/components/public/page-hero";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn how DataVerse Technologies builds websites, custom software and AI assistants, and what to expect from the first estimate through launch and support.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={siteConfig.name}
        description="We build websites, custom software, and AI assistants that help businesses manage orders and respond to customers."
        model="ribbon"
      >
        <div className="actions">
          <Link className="action primary" href="/portfolio">
            See our work <ArrowUpRight aria-hidden="true" />
          </Link>
          <a className="jump px-2" href="#working-together">
            How we work <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </PageHero>
      <FounderNote />
      <CompanyIntroSection />
      <WorkingAgreement />
      <IndustriesSection />
      <ContactCtaSection description="Tell us what your team is trying to do and where things slow down. We’ll help you decide what to tackle first." />
    </>
  );
}
