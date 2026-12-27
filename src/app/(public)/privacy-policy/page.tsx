import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Privacy Policy (Draft)",
  description:
    "Draft privacy policy for DataVerse Technologies covering inquiry communications, data minimization, and contact channels.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal · Draft Pending Final Business Review"
        title="Privacy Policy"
        description="How DataVerse Technologies handles personal and business inquiry information."
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed sm:text-base">
            <div className="bg-surface-subtle border-border-light rounded-md border p-4 text-xs sm:text-sm">
              <strong>Notice:</strong> This is a preliminary draft prepared during
              website development. Business owner and legal review (including final
              contact email, retention schedule, and analytics disclosures) is required
              prior to production launch.
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-ink-primary text-xl font-bold">
                1. Information We Collect
              </h2>
              <p className="text-ink-secondary">
                When you contact {siteConfig.name} via email or direct messaging
                channels, we receive the contact details and project information you
                voluntarily provide (such as your name, email address, company name, and
                project requirements).
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-ink-primary text-xl font-bold">
                2. How Information Is Used
              </h2>
              <p className="text-ink-secondary">
                We use inquiry information solely to respond to your request, evaluate
                project scope, prepare proposals, and communicate regarding potential or
                active engagements. We do not sell or rent client contact data.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-ink-primary text-xl font-bold">
                3. Data Retention &amp; Security
              </h2>
              <p className="text-ink-secondary">
                We apply data-minimization principles and reasonable technical controls
                to protect inquiry records from unauthorized access. Final retention
                periods and third-party processor disclosures (hosting, email,
                analytics) will be confirmed before Phase 6/12 launch.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-ink-primary text-xl font-bold">
                4. Contact &amp; Data Requests
              </h2>
              <p className="text-ink-secondary">
                You may request access, correction, or deletion of your inquiry details
                by reaching out via our{" "}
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
