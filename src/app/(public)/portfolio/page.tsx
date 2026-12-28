import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/public/page-hero";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { ExperienceLab } from "@/components/public/services/experience-lab";
import { PortfolioPreviewSection } from "@/components/public/portfolio-preview-section";
import { publishedCaseStudies } from "@/lib/public-content";
import { CaseStudyCard } from "@/components/public/case-study-card";

export const metadata = buildPageMetadata({
  title: "Portfolio & Interactive Demos",
  description:
    "Try interactive product demos for booking, customer support, workflow automation and resume building.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Explore the software from both sides."
        description="Take a customer’s seat, then see how their request reaches the team. These are hands-on examples of what we can build."
      >
        <div className="actions">
          <a href="#work" className="action primary">
            Try a product
          </a>
          <a className="action" href="#lab">
            Follow a booking
          </a>
        </div>
      </PageHero>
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
