import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const steps = [
  [
    "Talk through the problem",
    "Show us a task you repeat, a page customers struggle with, or a product idea. We’ll agree on what a useful first version should do.",
  ],
  [
    "Review a working prototype",
    "Try the main customer journey on your phone or laptop. We’ll adjust the layout and flow together before building the rest.",
  ],
  [
    "Build and test",
    "We connect your tools and test real situations, from a missed booking to a question that needs a human reply. You’ll get a private link to try it yourself.",
  ],
  [
    "Launch and hand over",
    "Once you approve the preview, we publish it on your domain, walk through everyday updates, and agree on any ongoing support.",
  ],
] as const;
const questions = [
  [
    "Can you improve an existing website?",
    "Yes. Send the link and tell us where people get stuck. We can start with a single page, add a booking flow, or connect a tool you already use.",
  ],
  [
    "How do you estimate cost and timing?",
    "We look at the pages, workflows, and integrations you need. Once we agree on the first version, we can estimate the work and explain what each milestone includes.",
  ],
  [
    "What if an AI assistant can’t answer?",
    "We can set up a handoff to your team. You decide which questions the assistant can handle and which ones need a person.",
  ],
  [
    "Do you work with clients outside Pakistan?",
    "Yes. We work remotely with businesses and agencies worldwide. We can agree on meeting times and share previews for review in your time zone.",
  ],
] as const;

export function ProcessSection({ faq = false }: { faq?: boolean }) {
  const sectionId = faq ? "faq" : "process";
  const headingId = sectionId + "-heading";
  return (
    <section
      id={sectionId}
      className="bg-brand-midnight text-brand-white scroll-mt-16"
      aria-labelledby={headingId}
    >
      <Container className="px-[5.5%] lg:px-8">
        <div
          className={cn(
            "grid gap-8 border-b border-white/15 py-16 md:grid-cols-[2fr_3fr] md:gap-[6%] lg:py-22",
            faq && "border-t",
          )}
        >
          <h2
            id={headingId}
            className="text-3xl font-semibold tracking-[-.045em] md:text-[2.65rem]"
          >
            {faq ? "Common questions" : "How we work"}
          </h2>
          <div>
            {(faq ? questions : steps).map(([title, description], position) => (
              <details
                open={!faq && position === 0}
                key={title}
                className="group border-b border-white/15 py-6 first:pt-1.5 last:border-0 last:pb-0"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium tracking-tight hover:text-sky-200 md:text-2xl [&::-webkit-details-marker]:hidden">
                  {title}
                  <Plus
                    size={20}
                    className="shrink-0 text-slate-300 transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 max-w-xl leading-relaxed text-slate-300 lg:text-lg">
                  {description}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
