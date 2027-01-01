import { acceptsInquiries } from "@/server/config";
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

      <section className="band paper">
        <Container>
          <div className="max-w-4xl space-y-10 text-[1.05rem] leading-relaxed">
            <div className="border-accent border-l-2 pl-5 text-sm leading-relaxed">
              <strong>Notice:</strong> This is a preliminary draft prepared during
              website development. Business owner and legal review (including final
              contact email, retention schedule, and analytics disclosures) is required
              prior to production launch.
            </div>

            <div className="space-y-3">
              <h2 className="subheading">1. Information We Collect</h2>
              <p className="text-ink-secondary">
                When you review a project brief, our server checks the fields without
                recording the message. A temporary request counter limits abuse.{" "}
                {acceptsInquiries() &&
                  "If you select Send inquiry, we store your brief and contact details, including any optional mobile number, in our private inquiry database. We may send an internal notification through Google or Resend. "}
                Opening a draft shares the text with the selected email or messaging
                service. When you contact {siteConfig.name} via email or direct
                messaging channels, we receive the contact details and project
                information you voluntarily provide, such as your name, email address,
                company name, and project requirements. If you include a mobile number,
                it appears in your draft so we can reach you there.
              </p>
              <p className="text-ink-secondary">
                When you switch themes, we save your color preference in a first-party
                cookie for up to one year. It contains only your choice of charcoal or
                muted green. You can switch colors again or clear the cookie in your
                browser.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="subheading">2. How Information Is Used</h2>
              <p className="text-ink-secondary">
                We use inquiry information solely to respond to your request, evaluate
                project scope, prepare proposals, and communicate regarding potential or
                active engagements. We do not sell or rent client contact data.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="subheading">3. Data Retention &amp; Security</h2>
              <p className="text-ink-secondary">
                We apply data-minimization principles and reasonable technical controls
                to protect inquiry records from unauthorized access. We keep inquiries
                to manage correspondence and follow-up. The retention schedule is
                pending review before launch.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="subheading">4. Contact &amp; Data Requests</h2>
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
