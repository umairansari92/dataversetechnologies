import Link from "next/link";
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
    "Browse our latest software projects and try interactive demonstrations of web applications, AI and automation.",
  path: "/portfolio",
});

export default async function PortfolioPage({ searchParams }: PageProps<"/portfolio">) {
  const page = (await searchParams).page ?? "1";
  if (typeof page !== "string" || !/^\d{1,4}$/.test(page) || Number(page) < 1)
    notFound();
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Software you can explore."
        description="See the projects and products behind our work, then try a software demo with sample data."
      >
        <div className="actions">
          <a href="#work" className="action primary">
            View projects
          </a>
          <Link className="action" href="/interactive-demos">
            Try the demos
          </Link>
        </div>
      </PageHero>
      <Work all page={Number(page)} />
      <PortfolioPreviewSection />
      <ExperienceLab />
      <ContactCtaSection />
    </>
  );
}
