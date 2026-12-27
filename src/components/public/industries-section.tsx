import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { industriesServed } from "@/lib/site-config";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-brand-navy scroll-mt-18 border-b border-white/10 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="industries-heading"
          eyebrow="Industries & Clients"
          title="Who We Partner With"
          description="Tailored digital systems designed for teams that need reliable execution, clear communication, and practical technology."
          tone="dark"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industriesServed.map((industry) => (
            <div
              key={industry.id}
              className="bg-brand-midnight/60 rounded-lg border border-white/10 p-6 transition-colors duration-200 hover:border-white/25"
            >
              <h3 className="font-display text-brand-white text-lg font-semibold">
                {industry.title}
              </h3>
              <p className="text-brand-slate mt-2.5 text-sm leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
