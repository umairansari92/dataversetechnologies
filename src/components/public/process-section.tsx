import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { developmentProcessSteps } from "@/lib/site-config";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-brand-white text-ink-primary border-border-light scroll-mt-18 border-b py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="process-heading"
          eyebrow="How We Work"
          title="A Structured, Transparent Delivery Process"
          description="Clear milestones, honest scoping, and security-minded engineering from initial discovery through launch."
          tone="light"
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {developmentProcessSteps.map((step) => (
            <li
              key={step.stepNumber}
              className="bg-surface-light border-border-light flex flex-col justify-between rounded-lg border p-6"
            >
              <div>
                <span className="text-brand-blue font-display text-sm font-bold tracking-wider">
                  {step.stepNumber}
                </span>
                <h3 className="font-display text-ink-primary mt-3 text-lg leading-snug font-semibold">
                  {step.title}
                </h3>
                <p className="text-ink-secondary mt-2.5 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
