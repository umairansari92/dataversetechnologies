import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

export function ContactCtaSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-brand-midnight relative scroll-mt-18 overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="from-brand-blue/12 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
      />

      <Container className="relative">
        <div className="bg-brand-navy rounded-lg border border-white/10 p-8 sm:p-12 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <SectionHeading
                id="contact-heading"
                eyebrow="Start a Conversation"
                title="Have a Business Problem Worth Solving?"
                description="Share your goals, timeline, or operational bottleneck. We respond directly with practical next steps — not a generic sales pitch."
                tone="dark"
              />
              <p className="text-brand-slate text-xs">
                Note: The structured interactive project-inquiry form will be added in
                Phase 6. Until then, use the direct contact options alongside.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row xl:justify-end">
              <a
                href={`mailto:${siteConfig.provisionalContact.email}`}
                className={getButtonClassName({
                  variant: "primary",
                  size: "lg",
                })}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email DataVerse</span>
              </a>
              <a
                href={siteConfig.provisionalContact.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={getButtonClassName({
                  variant: "outline",
                  size: "lg",
                })}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
