import Link from "next/link";
import { ArrowRight, Bot, Globe, Workflow } from "lucide-react";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { serviceDivisions, siteConfig } from "@/lib/site-config";

const divisionIcons = {
  "web-development": Globe,
  "ai-solutions": Bot,
  "business-automation": Workflow,
} as const;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-brand-midnight hero-grid-pattern relative overflow-hidden border-b border-white/10"
    >
      {/* Restrained directional ambient gradient */}
      <div
        aria-hidden="true"
        className="from-brand-blue/15 via-brand-navy/10 pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent"
      />

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            <p className="text-brand-sky text-xs font-semibold tracking-[0.2em] uppercase">
              {siteConfig.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="font-display text-brand-white text-4xl leading-[1.12] font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {siteConfig.heroHeadline}
            </h1>

            <p className="text-brand-slate max-w-2xl text-lg leading-relaxed sm:text-xl">
              {siteConfig.heroSupportingText}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="#contact"
                className={getButtonClassName({
                  variant: "primary",
                  size: "lg",
                })}
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#services"
                className={getButtonClassName({
                  variant: "outline",
                  size: "lg",
                })}
              >
                Explore Our Services
              </Link>
            </div>

            <p className="text-brand-slate border-l border-white/20 pl-4 text-sm">
              {siteConfig.coreMessage}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-brand-navy/90 rounded-lg border border-white/10 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-brand-white text-xs font-semibold tracking-[0.16em] uppercase">
                  Three Core Divisions
                </span>
                <span className="text-brand-sky text-xs font-medium">
                  {siteConfig.slogan}
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {serviceDivisions.map((division) => {
                  const DivisionIcon = divisionIcons[division.id];

                  return (
                    <div
                      key={division.id}
                      className="flex items-start gap-4 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-brand-blue/15 text-brand-sky inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10"
                      >
                        <DivisionIcon className="h-5 w-5" />
                      </span>
                      <div className="space-y-1">
                        <h2 className="font-display text-brand-white text-base font-semibold">
                          {division.title}
                        </h2>
                        <p className="text-brand-slate text-sm leading-relaxed">
                          {division.tagline}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
