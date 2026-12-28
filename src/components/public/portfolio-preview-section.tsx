import { CirclePlay } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ProjectDemo } from "./home/demos";

// Simulations stay separate from verified entries on the portfolio route.
export function PortfolioPreviewSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-brand-midnight text-brand-white scroll-mt-24 pb-16 lg:pb-24"
    >
      <Container className="px-[5.5%] lg:px-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-9">
          <h2
            id="work-heading"
            className="text-[1.65rem] font-semibold tracking-[-.05em] sm:text-4xl lg:text-[2.6rem]"
          >
            Selected work
          </h2>
          <span className="flex items-center gap-2 text-sm text-slate-300">
            <CirclePlay
              className="hidden min-[400px]:block"
              size={18}
              aria-hidden="true"
            />
            Interactive demos
          </span>
        </div>
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          <ProjectDemo kind="resume" />
          <ProjectDemo kind="farm" />
        </div>
      </Container>
    </section>
  );
}
