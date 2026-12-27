import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { getButtonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { serviceDetails } from "@/lib/public-content";
import { buildPageMetadata } from "@/lib/seo";
import { coreServices, serviceDivisions, type ServiceSlug } from "@/lib/site-config";

interface ServiceDetailPageProps {
  params: Promise<{ serviceSlug: string }>;
}

function resolveServiceDetail(serviceSlug: string) {
  if (Object.hasOwn(serviceDetails, serviceSlug)) {
    return serviceDetails[serviceSlug as ServiceSlug];
  }
  return undefined;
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
      <section className="bg-brand-midnight hero-grid-pattern relative overflow-hidden border-b border-white/10 py-18 sm:py-24">
        <div
          aria-hidden="true"
          className="from-brand-blue/12 pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent"
        />
        <Container className="relative">
          <div className="max-w-3xl space-y-6">
            <Link
              href="/services"
              className="text-brand-slate hover:text-brand-white focus-visible:ring-brand-sky inline-flex items-center gap-2 rounded-sm text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Services</span>
            </Link>

            {parentDivision ? (
              <p className="text-brand-sky text-xs font-semibold tracking-[0.2em] uppercase">
                Division {parentDivision.number} · {parentDivision.title}
              </p>
            ) : null}

            <h1 className="font-display text-brand-white text-4xl leading-[1.14] font-bold tracking-tight sm:text-5xl">
              {serviceDetail.title}
            </h1>

            <p className="text-brand-slate text-base leading-relaxed sm:text-lg">
              {serviceDetail.intro}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="/contact"
                className={getButtonClassName({ variant: "primary", size: "md" })}
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/process"
                className={getButtonClassName({ variant: "outline", size: "md" })}
              >
                See Delivery Process
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-white text-ink-primary border-border-light border-b py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="bg-surface-light border-border-light rounded-lg border p-8">
              <h2 className="font-display text-ink-primary text-2xl font-bold">
                Business Problems We Address
              </h2>
              <ul className="mt-6 space-y-3.5">
                {serviceDetail.businessProblems.map((problem) => (
                  <li
                    key={problem}
                    className="text-ink-secondary flex items-start gap-3 text-sm leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                    />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-light border-border-light rounded-lg border p-8">
              <h2 className="font-display text-ink-primary text-2xl font-bold">
                Solutions &amp; Capabilities
              </h2>
              <ul className="mt-6 space-y-3.5">
                {serviceDetail.solutionsAndCapabilities.map((capability) => (
                  <li
                    key={capability}
                    className="text-ink-primary flex items-start gap-3 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      className="text-brand-blue mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="bg-surface-subtle border-border-light rounded-lg border p-6">
              <h3 className="font-display text-ink-primary text-lg font-semibold">
                Practical Use Cases
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {serviceDetail.useCases.map((useCase) => (
                  <li key={useCase} className="text-ink-secondary leading-relaxed">
                    • {useCase}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-subtle border-border-light rounded-lg border p-6">
              <h3 className="font-display text-ink-primary text-lg font-semibold">
                Deliverables &amp; Scope
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {serviceDetail.deliverablesAndScope.map((deliverable) => (
                  <li key={deliverable} className="text-ink-secondary leading-relaxed">
                    • {deliverable}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-subtle border-border-light rounded-lg border p-6">
              <h3 className="font-display text-ink-primary text-lg font-semibold">
                Who It Fits Best
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {serviceDetail.suitableCustomers.map((customerType) => (
                  <li key={customerType} className="text-ink-secondary leading-relaxed">
                    • {customerType}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-navy border-b border-white/10 py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-brand-sky text-xs font-semibold tracking-[0.18em] uppercase">
                Delivery Approach
              </p>
              <h2 className="font-display text-brand-white text-3xl font-bold tracking-tight">
                How We Deliver This Service
              </h2>
              <ul className="mt-4 space-y-3">
                {serviceDetail.deliveryApproach.map((step) => (
                  <li
                    key={step}
                    className="text-brand-slate flex items-start gap-3 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      className="text-brand-sky mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <p className="text-brand-sky text-xs font-semibold tracking-[0.18em] uppercase">
                Common Questions
              </p>
              <h2 className="font-display text-brand-white text-3xl font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-4">
                {serviceDetail.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-brand-midnight/60 rounded-lg border border-white/10 p-6"
                  >
                    <h3 className="font-display text-brand-white text-base font-semibold">
                      {faq.question}
                    </h3>
                    <p className="text-brand-slate mt-2 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}
