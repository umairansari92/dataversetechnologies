import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHero } from "@/components/public/page-hero";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { founderProfile } from "@/lib/public-content";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: `Founder — ${founderProfile.name}`,
  description: `Learn about ${founderProfile.name}, founder of DataVerse Technologies, focused on web development, AI solutions, and business automation.`,
  path: "/founder",
});

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow="Founder Profile"
        title={`${founderProfile.name} — ${founderProfile.role}`}
        description={founderProfile.summary}
        primaryCtaLabel="Discuss Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="bg-brand-navy text-brand-white rounded-lg border border-white/10 p-8">
                <p className="text-brand-sky text-xs font-semibold tracking-[0.18em] uppercase">
                  Leadership &amp; Base
                </p>
                <h2 className="font-display mt-3 text-2xl font-bold">
                  {founderProfile.name}
                </h2>
                <p className="text-brand-slate mt-1 text-sm">{founderProfile.role}</p>
                <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
                  <div>
                    <dt className="text-brand-slate text-xs uppercase">Company</dt>
                    <dd className="text-brand-white font-medium">{siteConfig.name}</dd>
                  </div>
                  <div>
                    <dt className="text-brand-slate text-xs uppercase">Location</dt>
                    <dd className="text-brand-white font-medium">
                      {founderProfile.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-brand-slate text-xs uppercase">Core Focus</dt>
                    <dd className="text-brand-white font-medium">
                      {siteConfig.positioning}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="space-y-10 lg:col-span-7">
              <div>
                <SectionHeading
                  eyebrow="Technical & Business Focus"
                  title="Direct Engineering Accountability"
                  tone="light"
                />
                <ul className="mt-6 space-y-3">
                  {founderProfile.focusAreas.map((focusArea) => (
                    <li
                      key={focusArea}
                      className="bg-surface-light border-border-light flex items-start gap-3 rounded-md border p-4 text-sm"
                    >
                      <CheckCircle2
                        className="text-brand-blue mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-ink-primary">{focusArea}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-ink-primary text-xl font-bold">
                  How We Work Together
                </h3>
                <ul className="mt-4 space-y-3">
                  {founderProfile.workingModel.map((workingPoint) => (
                    <li
                      key={workingPoint}
                      className="text-ink-secondary flex items-start gap-3 text-sm leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-brand-blue mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <span>{workingPoint}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className={getButtonClassName({
                      variant: "outlineLight",
                      size: "sm",
                    })}
                  >
                    About DataVerse
                  </Link>
                  <Link
                    href="/process"
                    className={getButtonClassName({
                      variant: "outlineLight",
                      size: "sm",
                    })}
                  >
                    Delivery Process
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}
