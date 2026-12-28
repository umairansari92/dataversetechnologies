"use client";
import { useRef, useState } from "react";
import { CalendarDays, MessagesSquare, Workflow } from "lucide-react";
import { type ServiceDivisionId } from "@/lib/site-config";
import { StudioVisitProvider, StudioExample } from "./studio-example";
import styles from "./services.module.css";

const steps = [
  {
    id: "web-development",
    icon: CalendarDays,
    label: "Book a visit",
    guide: "Choose a day and time. The assistant will remember your selection.",
  },
  {
    id: "ai-solutions",
    icon: MessagesSquare,
    label: "Ask the assistant",
    guide: "Check your visit time or ask about parking. Replies use local sample data.",
  },
  {
    id: "business-automation",
    icon: Workflow,
    label: "Run the workflow",
    guide: "See how the same request becomes a calendar entry and a reminder.",
  },
] as const;
export function ExperienceLab() {
  const [selectedStep, selectStep] = useState<ServiceDivisionId>("web-development");
  const group = useRef<HTMLDivElement>(null);
  function advance(id: ServiceDivisionId) {
    selectStep(id);
    group.current
      ?.querySelector<HTMLButtonElement>("#step-" + id)
      ?.focus({ preventScroll: true });
  }
  return (
    <section
      className={"band paper " + styles.lab}
      id="lab"
      aria-labelledby="lab-heading"
    >
      <div className="frame split items-center">
        <div>
          <p className="lens">Experience lab</p>
          <h2 className="heading" id="lab-heading">
            One booking.
            <br />
            Three connected tools.
          </h2>
          <p className="lead">
            Try a studio visit from start to finish. Your choices stay on this page.
          </p>
          <div role="group" aria-label="Studio tour steps" className="mt-7" ref={group}>
            {steps.map(({ id, icon: Icon, label, guide }) => (
              <button
                key={id}
                type="button"
                id={"step-" + id}
                className={styles.step}
                aria-pressed={selectedStep === id}
                aria-controls={"sample-" + id}
                onClick={() => selectStep(id)}
              >
                <Icon size={21} aria-hidden="true" />
                <span>
                  {label}
                  {selectedStep === id && <small>{guide}</small>}
                </span>
              </button>
            ))}
          </div>
        </div>
        <StudioVisitProvider onAdvance={advance}>
          <div className="min-w-0">
            {steps.map(({ id }) => (
              <div key={id} id={"sample-" + id} hidden={selectedStep !== id}>
                <StudioExample division={id} />
              </div>
            ))}
          </div>
        </StudioVisitProvider>
      </div>
    </section>
  );
}
