import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Intentionally displays no fabricated projects, client logos, or unverified metrics.
 * Published case studies will appear here automatically once verified and managed
 * through the upcoming portfolio CMS (Phases 5 & 9).
 */
export function PortfolioPreviewSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-surface-subtle text-ink-primary border-border-light scroll-mt-18 border-b py-20 sm:py-24"
    >
      <Container>
        <div className="bg-surface-light border-border-light grid gap-8 rounded-lg border p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <SectionHeading
              id="work-heading"
              eyebrow="Selected Work"
              title="Verified Case Studies Are Being Prepared"
              description="We publish only real, verified project details — complete with the business problem, solution architecture, and actual outcomes. Our curated case-study library is currently under review before publication."
              tone="light"
            />
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <span
              aria-hidden="true"
              className="bg-brand-blue/10 text-brand-blue inline-flex h-12 w-12 items-center justify-center rounded-md"
            >
              <FolderKanban className="h-6 w-6" />
            </span>
            <p className="text-ink-secondary text-sm lg:text-right">
              Want to review relevant work samples directly? Request a walkthrough
              during a discovery conversation.
            </p>
            <Link
              href="#contact"
              className={getButtonClassName({
                variant: "outlineLight",
                size: "md",
              })}
            >
              Request Project Samples
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
