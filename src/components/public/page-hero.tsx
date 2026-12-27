import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: PageHeroProps) {
  return (
    <section className="bg-brand-midnight hero-grid-pattern relative overflow-hidden border-b border-white/10 py-18 sm:py-24">
      <div
        aria-hidden="true"
        className="from-brand-blue/12 pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent"
      />
      <Container className="relative">
        <div className="max-w-3xl space-y-6">
          <p className="text-brand-sky text-xs font-semibold tracking-[0.2em] uppercase">
            {eyebrow}
          </p>
          <h1 className="font-display text-brand-white text-4xl leading-[1.14] font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="text-brand-slate text-base leading-relaxed sm:text-lg">
            {description}
          </p>
          {primaryCtaLabel && primaryCtaHref ? (
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={primaryCtaHref}
                className={getButtonClassName({ variant: "primary", size: "md" })}
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {secondaryCtaLabel && secondaryCtaHref ? (
                <Link
                  href={secondaryCtaHref}
                  className={getButtonClassName({ variant: "outline", size: "md" })}
                >
                  {secondaryCtaLabel}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
