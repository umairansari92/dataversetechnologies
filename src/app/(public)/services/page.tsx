import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { ServiceDirectory } from "@/components/public/services/service-directory";
import { ServicesHero } from "@/components/public/services/services-hero";
import { Container } from "@/components/ui/container";
import { getButtonClassName } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Web Development, AI Solutions & Business Automation Services",
  description:
    "Compare six DataVerse services, from custom websites to AI agents and business software. Try a sample booking to see how the tools work together.",
  path: "/services",
  noIndex: process.env.VERCEL_ENV === "preview",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <ServicesHero />
      <ServiceDirectory />
      <section
        aria-labelledby="discuss-heading"
        className="bg-brand-midnight text-brand-white py-16 sm:py-24"
      >
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <h2
              id="discuss-heading"
              className="text-3xl font-semibold tracking-[-0.045em] md:text-5xl"
            >
              Not sure where to start?
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">
              Tell Umair what slows your team down. We’ll help you decide what to build
              first and what can wait.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              href="/contact"
              className={getButtonClassName({ size: "lg", className: "rounded-xl" })}
            >
              Start Your Project <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
            <Link
              href="/#work"
              className="inline-flex min-h-12 items-center gap-2 font-medium hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Explore Our Work <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
