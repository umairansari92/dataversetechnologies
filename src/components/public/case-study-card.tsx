import { ArrowUpRight } from "lucide-react";
import type { PortfolioCaseStudy } from "@/lib/public-content";

export interface CaseStudyCardProps {
  caseStudy: PortfolioCaseStudy;
}

/**
 * Reusable case-study card prepared for future CMS-backed portfolio items.
 * Renders only verified fields provided in `caseStudy`.
 */
export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <article className="bg-surface-light border-border-light flex flex-col justify-between rounded-lg border p-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-brand-blue font-semibold tracking-wide uppercase">
            {caseStudy.category}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-ink-secondary">{caseStudy.industry}</span>
        </div>
        <h2 className="font-display text-ink-primary text-xl font-bold">
          {caseStudy.title}
        </h2>
        <p className="text-ink-secondary text-sm leading-relaxed">
          {caseStudy.tagline}
        </p>
        <p className="text-ink-secondary text-sm leading-relaxed">
          {caseStudy.summary}
        </p>
      </div>

      <div className="border-border-light mt-6 space-y-4 border-t pt-4">
        <ul className="flex flex-wrap gap-2">
          {caseStudy.technologies.map((technology) => (
            <li
              key={technology}
              className="bg-surface-subtle text-ink-primary rounded px-2.5 py-1 text-xs font-medium"
            >
              {technology}
            </li>
          ))}
        </ul>
        {caseStudy.liveUrl ? (
          <a
            href={caseStudy.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-blue hover:text-brand-blue-hover inline-flex items-center gap-1.5 text-sm font-semibold"
          >
            <span>View Live Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
