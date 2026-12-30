import Link from "next/link";
import { Work } from "@/components/public/business/work";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/public/page-hero";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { ExperienceLab } from "@/components/public/services/experience-lab";
import { PortfolioPreviewSection } from "@/components/public/portfolio-preview-section";
import { publishedCaseStudies } from "@/lib/public-content";
import { CaseStudyCard } from "@/components/public/case-study-card";

export const metadata = buildPageMetadata({
  title: "Our Work & Interactive Demos",
  description:
    "Explore CVifyPro, Edu Liaquatabad, LifeSync Hub and Nikhaar, then try our interactive software demonstrations.",
  path: "/portfolio",
});

export default function PortfolioPage() {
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
      <Work all />
      {publishedCaseStudies.length > 0 && (
        <section className="band paper">
          <div className="frame">
            <h2 className="heading">Published work</h2>
            {publishedCaseStudies.map((study) => (
              <CaseStudyCard key={study.slug} caseStudy={study} />
            ))}
          </div>
        </section>
      )}
      <PortfolioPreviewSection />
      <ExperienceLab />
      <ContactCtaSection />
    </>
  );
}
