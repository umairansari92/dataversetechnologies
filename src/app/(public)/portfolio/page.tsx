import Link from "next/link";
import { publishedProjects } from "@/server/services/portfolio";
import { Work } from "@/components/public/business/work";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/public/page-hero";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { ExperienceLab } from "@/components/public/services/experience-lab";
import { PortfolioPreviewSection } from "@/components/public/portfolio-preview-section";
import { notFound } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Our Work & Interactive Demos",
  description:
    "Try interactive demos of web apps, AI assistants and automated workflows using sample data.",
  path: "/portfolio",
});

export default async function PortfolioPage({ searchParams }: PageProps<"/portfolio">) {
  const page = (await searchParams).page ?? "1";
  if (typeof page !== "string" || !/^\d{1,4}$/.test(page) || Number(page) < 1)
    notFound();
  const { selected, more } = await publishedProjects(true, Number(page));
  if (Number(page) > 1 && !selected.length) notFound();
  const hasProjects = selected.length > 0;
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Software you can explore."
        description={
          hasProjects
            ? "See what we’ve built or try a software demo with sample data."
            : "Try a resume builder, book a sample visit or see how an assistant answers customer questions."
        }
      >
        <div className="actions">
          {hasProjects ? (
            <a href="#work" className="action primary">
              View projects
            </a>
          ) : (
            <a href="#product-demos" className="action primary">
              Try an example
            </a>
          )}
          <Link className="action" href="/interactive-demos">
            {hasProjects ? "Try the demos" : "Explore more demos"}
          </Link>
        </div>
      </PageHero>
      <Work projects={selected} page={Number(page)} more={more} />
      <PortfolioPreviewSection />
      <ExperienceLab />
      <ContactCtaSection />
    </>
  );
}
