import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions (Draft)",
  description:
    "Draft terms and conditions governing the use of the DataVerse Technologies website and project engagement scope.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal · Draft Pending Final Business Review"
        title="Terms and Conditions"
        description="General terms governing use of the DataVerse Technologies website."
      />

      <section className="band paper">
        <Container>
          <div className="max-w-4xl space-y-10 text-[1.05rem] leading-relaxed">
            <div className="border-l-2 border-blue-600 pl-5 text-sm leading-relaxed">
              <strong>Notice:</strong> This is a preliminary draft prepared during
              website development. Final legal terms, governing jurisdiction, and
              commercial contract clauses require owner review prior to production
              launch.
            </div>

            <div className="space-y-3">
              <h2 className="subheading">1. Website Purpose</h2>
              <p className="text-ink-secondary">
                This website provides general information about {siteConfig.name} and
                its web development, AI solutions, and business automation services.
                Content on this site does not constitute a binding offer or contract.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="subheading">2. Project Engagements</h2>
              <p className="text-ink-secondary">
                All client projects, timelines, deliverables, intellectual property
                ownership, and payment milestones are governed by separate written
                project agreements or statements of work executed between{" "}
                {siteConfig.name} and the client.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="subheading">3. Intellectual Property</h2>
              <p className="text-ink-secondary">
                Unless otherwise stated, text, layout, and original branding elements on
                this website belong to {siteConfig.name}. External links are provided
                for convenience and remain the responsibility of their respective
                operators.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="subheading">4. Questions</h2>
              <p className="text-ink-secondary">
                For questions regarding these terms, please reach out through our{" "}
                <Link
                  href="/contact"
                  className="text-brand-blue font-medium underline underline-offset-4"
                >
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
