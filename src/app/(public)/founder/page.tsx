import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { ContentList } from "@/components/public/content-list";
import { founderProfile } from "@/lib/public-content";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: `Founder | ${founderProfile.name}`,
  description: `Learn about ${founderProfile.name}, founder of DataVerse Technologies, focused on web development, AI solutions, and business automation.`,
  path: "/founder",
});

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow={founderProfile.role}
        title={"Meet " + founderProfile.name + "."}
        description={founderProfile.summary}
      >
        <div className="actions">
          <Link className="action primary" href="/contact">
            Talk to Umair
          </Link>
          <Link className="action" href="/about">
            About DataVerse
          </Link>
        </div>
      </PageHero>
      <section className="band indigo">
        <div className="frame split">
          <ContentList title="Technical focus" items={founderProfile.focusAreas} />
          <ContentList title="Working together" items={founderProfile.workingModel} />
        </div>
        <div className="frame mt-10 flex flex-wrap items-center gap-x-7">
          <span>{founderProfile.location}</span>
          <a
            className="jump"
            target="_blank"
            rel="noopener noreferrer"
            href={siteConfig.provisionalContact.gitHubUrl}
          >
            GitHub
          </a>
          <a
            className="jump"
            target="_blank"
            rel="noopener noreferrer"
            href={siteConfig.provisionalContact.linkedInUrl}
          >
            LinkedIn
          </a>
          <Link className="jump" href="/process">
            Our process
          </Link>
        </div>
      </section>
      <ContactCtaSection />
    </>
  );
}
