import { FAQ } from "@/components/public/faq";
import { ProjectBrief } from "@/components/public/home/project-brief";
import { ContentList } from "@/components/public/content-list";
import { PageHero } from "@/components/public/page-hero";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";

import { serviceDetails } from "@/lib/public-content";
import { buildPageMetadata } from "@/lib/seo";
import { coreServices, serviceDivisions, type ServiceSlug } from "@/lib/site-config";

interface ServiceDetailPageProps {
  params: Promise<{ serviceSlug: string }>;
}

function resolveServiceDetail(serviceSlug: string) {
  const service = coreServices.find((offering) => offering.slug === serviceSlug);
  return service ? serviceDetails[service.slug] : undefined;
}

export function generateStaticParams(): Array<{ serviceSlug: ServiceSlug }> {
  return coreServices.map((service) => ({ serviceSlug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { serviceSlug } = await params;
  const serviceDetail = resolveServiceDetail(serviceSlug);

  if (!serviceDetail) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested service page does not exist.",
      path: `/services/${serviceSlug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: serviceDetail.seoTitle,
    description: serviceDetail.seoDescription,
    path: `/services/${serviceDetail.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { serviceSlug } = await params;
  const serviceDetail = resolveServiceDetail(serviceSlug);

  if (!serviceDetail) {
    notFound();
  }

  const parentDivision = serviceDivisions.find(
    (division) => division.id === serviceDetail.divisionId,
  );

  return (
    <>
      <PageHero
        eyebrow={parentDivision?.title ?? "Services"}
        title={serviceDetail.title}
        description={serviceDetail.intro}
        model={serviceDetail.divisionId}
      >
        <div className="actions">
          <ProjectBrief placement="service" division={serviceDetail.divisionId} />
          <Link className="jump" href="/services">
            <ArrowLeft aria-hidden="true" />
            All services
          </Link>
        </div>
      </PageHero>
      <section className="band paper">
        <div className="frame split">
          <ContentList
            title="Where teams get stuck"
            items={serviceDetail.businessProblems}
          />
          <ContentList
            title="What we build"
            items={serviceDetail.solutionsAndCapabilities}
          />
        </div>
      </section>
      <section className="band">
        <div className="frame split">
          <ContentList title="Common uses" items={serviceDetail.useCases} />
          <ContentList
            title="What you receive"
            items={serviceDetail.deliverablesAndScope}
          />
        </div>
      </section>
      <section className="band indigo">
        <div className="frame split">
          <ContentList title="Who it’s for" items={serviceDetail.suitableCustomers} />
          <div>
            <ContentList
              title="How we deliver"
              items={serviceDetail.deliveryApproach}
            />
            <Link className="jump mt-5" href="/process">
              See the full process
            </Link>
          </div>
        </div>
      </section>
      <FAQ items={serviceDetail.faqs} />
      <ContactCtaSection />
    </>
  );
}
