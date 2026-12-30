import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { ProcessSection } from "@/components/public/process-section";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { FAQ } from "@/components/public/faq";

export const metadata = buildPageMetadata({
  title: "Our Development Process",
  description:
    "How DataVerse Technologies delivers software, from discovery and solution design to development, security verification, deployment, and ongoing support.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Working together"
        title="A plan you can review at every step."
        description="Follow one project from the first conversation through design, testing and support. Open a milestone to see what you’ll review."
      >
        <div className="actions">
          <a className="action primary" href="#process">
            See all seven steps
          </a>
          <Link href="/interactive-demos" className="action">
            Try a demo
          </Link>
        </div>
      </PageHero>
      <ProcessSection detailed />
      <FAQ />
      <ContactCtaSection />
    </>
  );
}
