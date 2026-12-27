import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/public/page-hero";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Contact & Project Inquiries",
  description:
    "Start a conversation with DataVerse Technologies about web development, AI solutions, or business process automation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact DataVerse Technologies"
        title="Discuss Your Project."
        description="Tell us about your business challenge, goals, and timeline. We respond directly with practical next steps."
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-3">
                <p className="text-brand-blue text-xs font-semibold tracking-[0.18em] uppercase">
                  Direct Channels
                </p>
                <h2 className="font-display text-ink-primary text-3xl font-bold tracking-tight">
                  Reach Us Directly
                </h2>
                <p className="text-ink-secondary text-sm leading-relaxed sm:text-base">
                  Operating from {siteConfig.founder.location}, serving clients
                  worldwide through remote, contract, and project-based engagements.
                </p>
                <p className="text-ink-secondary text-xs">
                  Note: These contact channels are carried over provisionally from the
                  existing repository and remain flagged for final business
                  verification.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${siteConfig.provisionalContact.email}`}
                  className="bg-surface-light border-border-light hover:border-brand-blue/50 flex items-center justify-between rounded-lg border p-5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="bg-brand-blue/10 text-brand-blue inline-flex h-10 w-10 items-center justify-center rounded-md"
                    >
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-ink-secondary text-xs font-medium uppercase">
                        Email
                      </p>
                      <p className="text-ink-primary text-sm font-semibold break-all sm:text-base">
                        {siteConfig.provisionalContact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="text-ink-secondary h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={siteConfig.provisionalContact.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-light border-border-light hover:border-brand-blue/50 flex items-center justify-between rounded-lg border p-5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="bg-brand-blue/10 text-brand-blue inline-flex h-10 w-10 items-center justify-center rounded-md"
                    >
                      <MessageSquare className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-ink-secondary text-xs font-medium uppercase">
                        WhatsApp / Phone
                      </p>
                      <p className="text-ink-primary text-sm font-semibold sm:text-base">
                        {siteConfig.provisionalContact.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="text-ink-secondary h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.provisionalContact.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getButtonClassName({
                    variant: "outlineLight",
                    size: "sm",
                  })}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.provisionalContact.gitHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getButtonClassName({
                    variant: "outlineLight",
                    size: "sm",
                  })}
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-brand-navy text-brand-white rounded-lg border border-white/10 p-8 sm:p-10">
                <p className="text-brand-sky text-xs font-semibold tracking-[0.18em] uppercase">
                  Project Inquiry Guide
                </p>
                <h2 className="font-display mt-3 text-2xl font-bold">
                  What to Share in Your First Message
                </h2>
                <p className="text-brand-slate mt-3 text-sm leading-relaxed">
                  To help us give you a focused, practical response quickly, include
                  brief details on:
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "Your business or organization and what you are looking to improve",
                    "Which area fits best (Web Development, AI Solutions, or Business Automation)",
                    "Any existing website, software, or tools we should be aware of",
                    "Your target timeline and preferred way to follow up",
                  ].map((guidanceItem) => (
                    <li key={guidanceItem} className="flex items-start gap-3">
                      <CheckCircle2
                        className="text-brand-sky mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-brand-white">{guidanceItem}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-md border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-slate-300">
                  The interactive web inquiry form with server-side validation and rate
                  limiting will be introduced in Phase 6 alongside the secure backend
                  API. In the meantime, please use the direct Email or WhatsApp
                  channels.
                </div>

                <div className="mt-6">
                  <Link
                    href="/services"
                    className={getButtonClassName({ variant: "outline", size: "sm" })}
                  >
                    Review Services Before Reaching Out
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
