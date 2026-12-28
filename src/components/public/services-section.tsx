"use client";

import Link from "next/link";
import { useState } from "react";
import { AppWindow, Check, MessageSquareText, Workflow } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  coreServices,
  serviceDivisions,
  type ServiceDivisionId,
} from "@/lib/site-config";
import { ProjectBrief } from "./home/project-brief";

const examples = {
  "web-development": {
    icon: AppWindow,
    title: "Give customers a clear next step",
    description:
      "A restaurant needs a menu and a way to book. A distributor might need a portal where customers can check stock and reorder. We design the site around what people come to do.",
  },
  "ai-solutions": {
    icon: MessageSquareText,
    title: "Answer questions while you’re away",
    description:
      "An assistant can use your catalog and policies to answer questions, collect booking details, and pass unusual requests to a person with the conversation attached.",
  },
  "business-automation": {
    icon: Workflow,
    title: "Move orders out of the group chat",
    description:
      "Connect your order form, spreadsheet, and inbox. A new order can update stock, notify the right person, and prepare a confirmation without anyone retyping the details.",
  },
};
export function ServicesSection() {
  const [selected, setSelected] = useState<ServiceDivisionId>("web-development");
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-brand-white text-ink-primary scroll-mt-16 pt-16 lg:pt-24"
    >
      <Container className="px-[5.5%] lg:px-8">
        <h2
          id="services-heading"
          className="mb-9 text-3xl font-semibold tracking-[-.045em] md:text-[2.65rem]"
        >
          What we build
        </h2>
        <div className="grid gap-8 border-b border-slate-300 pb-14 md:min-h-92 md:grid-cols-[2fr_3fr] md:gap-[6%]">
          <div
            role="group"
            aria-label="Service divisions"
            className="flex flex-col gap-3"
          >
            {serviceDivisions.map((division) => {
              const Icon = examples[division.id].icon;
              return (
                <button
                  key={division.id}
                  type="button"
                  aria-pressed={selected === division.id}
                  aria-controls={"division-" + division.id}
                  onClick={() => setSelected(division.id)}
                  className="group focus-visible:outline-brand-blue aria-pressed:border-brand-navy aria-pressed:bg-brand-navy flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 p-4 text-left font-medium hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-3 aria-pressed:text-white lg:p-5"
                >
                  <Icon
                    size={21}
                    aria-hidden="true"
                    className="group-aria-pressed:text-brand-sky"
                  />
                  {division.title}
                </button>
              );
            })}
          </div>
          <div aria-live="polite">
            {serviceDivisions.map((division) => (
              <div
                id={"division-" + division.id}
                key={division.id}
                hidden={selected !== division.id}
              >
                <h3 className="text-2xl font-semibold tracking-tight">
                  {examples[division.id].title}
                </h3>
                <p className="text-ink-secondary mt-3 max-w-xl leading-relaxed lg:text-lg">
                  {examples[division.id].description}
                </p>
                <ul className="my-5 space-y-2">
                  {coreServices
                    .filter((service) => service.divisionId === division.id)
                    .map((service) => (
                      <li key={service.id}>
                        <Link
                          href={"/services/" + service.slug}
                          className="hover:text-brand-blue inline-flex items-center gap-3 font-medium underline decoration-slate-300 underline-offset-4"
                        >
                          <Check
                            className="text-brand-blue shrink-0"
                            size={18}
                            aria-hidden="true"
                          />
                          {service.title}
                        </Link>
                      </li>
                    ))}
                </ul>
                <ProjectBrief placement="service" division={division.id} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
