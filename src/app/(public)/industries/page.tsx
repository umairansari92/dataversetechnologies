import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { IndustriesSection } from "@/components/public/industries-section";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { sectors } from "@/lib/markets";
import { industryDetails } from "@/lib/public-content";

export const metadata = buildPageMetadata({
  title: "Industries We Support",
  description:
    "Explore the business segments DataVerse Technologies supports across startups, SMBs, educational institutions, e-commerce, service firms, and agencies.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Different businesses. Familiar problems."
        description="A school follows applications. A store follows orders. Both need clear answers for customers and reliable records for staff."
      />
      <IndustriesSection />
      <div className="frame py-12">
        {sectors
          .filter(
            (sector) => !industryDetails.some((industry) => industry.id === sector.id),
          )
          .map((sector) => (
            <section
              id={sector.id}
              key={sector.id}
              className="split border-foreground/15 border-b py-12"
            >
              <h2 className="subheading">{sector.title}</h2>
              <div>
                <p className="text-lg">{sector.description}</p>
                <Link className="jump mt-4" href={"/services/" + sector.service}>
                  Explore appointment software
                </Link>
              </div>
            </section>
          ))}
        {industryDetails.map((industry) => (
          <section
            id={industry.id}
            className="split border-foreground/15 border-b py-12"
            key={industry.id}
          >
            <div>
              <h2 className="subheading">{industry.title}</h2>
              <p className="lead">{industry.summary}</p>
            </div>
            <div>
              <h3 className="lens">Common challenges</h3>
              <ul className="text-detail list-disc space-y-2 pl-5 leading-relaxed">
                {industry.commonChallenges.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
              <h3 className="mt-6 font-semibold">What we can build</h3>
              <p className="text-detail mt-2 leading-relaxed">
                {industry.relevantSolutions.join(" · ")}
              </p>
            </div>
          </section>
        ))}
        <Link href="/services" className="jump mt-8">
          Explore services
        </Link>
      </div>
      <ContactCtaSection />
    </>
  );
}
