"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BellRing,
  CalendarCheck2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  MessageSquare,
  Play,
  RotateCcw,
  Send,
  Zap,
} from "lucide-react";
import type { ServiceDivisionId } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import styles from "./services.module.css";

const days = ["Mon 12", "Tue 13", "Wed 14", "Thu 15", "Fri 16"] as const;
const times = ["10:00 AM", "1:30 PM", "3:00 PM"] as const;

interface StudioVisit {
  day: (typeof days)[number];
  time: (typeof times)[number];
}
const sampleVisit: StudioVisit = { day: "Wed 14", time: "1:30 PM" };
const StudioVisitContext = createContext<{
  visit: StudioVisit | null;
  onAdvance: (id: ServiceDivisionId) => void;
  setVisit: (visit: StudioVisit | null) => void;
} | null>(null);

export function StudioVisitProvider({
  children,
  onAdvance,
}: {
  children: ReactNode;
  onAdvance: (id: ServiceDivisionId) => void;
}) {
  const [visit, setVisit] = useState<StudioVisit | null>(null);
  return (
    <StudioVisitContext.Provider value={{ visit, setVisit, onAdvance }}>
      {children}
    </StudioVisitContext.Provider>
  );
}
function useStudioVisit() {
  const studio = useContext(StudioVisitContext);
  if (!studio) throw new Error("Studio examples require a visit provider.");
  return studio;
}

function StudioCalendar() {
  const { visit, setVisit, onAdvance } = useStudioVisit();
  const [day, setDay] = useState<StudioVisit["day"]>(sampleVisit.day);
  const [time, setTime] = useState<StudioVisit["time"]>(sampleVisit.time);
  return (
    <>
      <div className={styles.exampleTitle}>
        <CalendarDays size={20} aria-hidden="true" />
        <h3>Book a studio tour</h3>
        <span className="ml-auto flex items-center gap-1.5 text-sm text-slate-600">
          <Clock3 size={15} aria-hidden="true" />
          30 min
        </span>
      </div>
      <div className={styles.booking} aria-live="polite">
        {visit ? (
          <div className="flex flex-col items-center gap-3 text-center">
            <CheckCircle2 className="text-brand-blue" size={34} aria-hidden="true" />
            <p className="text-xl font-semibold">Sample visit scheduled</p>
            <p>
              {visit.day} April at {visit.time}
            </p>
            <button
              type="button"
              onClick={() => onAdvance("ai-solutions")}
              className={styles.nextLink}
            >
              Ask the assistant about this visit{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <>
            <div role="group" aria-label="Tour day in April">
              <p className="mb-3 text-sm font-medium text-slate-600">April</p>
              <div className="grid grid-cols-5 gap-2">
                {days.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    aria-pressed={day === choice}
                    onClick={() => setDay(choice)}
                    className={styles.option}
                  >
                    <span>{choice.split(" ")[0]} </span>
                    <strong>{choice.split(" ")[1]}</strong>
                  </button>
                ))}
              </div>
            </div>
            <div role="group" aria-label="Tour time" className="grid grid-cols-3 gap-2">
              {times.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={choice === time}
                  onClick={() => setTime(choice)}
                  className={styles.option}
                >
                  {choice}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <Button
        onClick={() => setVisit(visit ? null : { day, time })}
        className="w-full cursor-pointer rounded-lg"
      >
        {visit ? "Change sample booking" : "Try booking"}
        <ArrowRight size={17} aria-hidden="true" />
      </Button>
    </>
  );
}

function StudioAssistant() {
  const { visit, onAdvance } = useStudioVisit();
  const appointment = visit ?? sampleVisit;
  const questions = [
    {
      prompt: "When is my tour?",
      response: `Your studio tour is booked for ${appointment.day} April at ${appointment.time}. It lasts 30 minutes.`,
    },
    {
      prompt: "Can I bring a guest?",
      response:
        "Yes, one guest can join your tour. For larger groups, I can put you in touch with the studio team.",
    },
    {
      prompt: "Is there parking?",
      response:
        "There are two visitor spaces next to the main entrance. If both are taken, try the public lot across the street.",
    },
  ] as const;
  const [question, setQuestion] = useState<(typeof questions)[number]>(questions[0]);
  return (
    <>
      <div className={styles.exampleTitle}>
        <MessageSquare size={20} aria-hidden="true" />
        <h3>Studio assistant</h3>
      </div>
      <div
        className="flex flex-col gap-3 py-5 text-[.95rem] leading-relaxed"
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="bg-brand-navy self-end rounded-xl rounded-br-sm px-4 py-2 text-white">
          {question.prompt}
        </p>
        <p key={question.prompt} className={styles.reply}>
          {question.response}
        </p>
      </div>
      <div
        role="group"
        aria-label="Try a sample question"
        className="flex flex-wrap gap-2"
      >
        {questions.map((choice) => (
          <button
            key={choice.prompt}
            className={styles.question}
            type="button"
            aria-pressed={choice.prompt === question.prompt}
            onClick={() => setQuestion(choice)}
          >
            {choice.prompt}
            <Send size={14} aria-hidden="true" />
          </button>
        ))}
      </div>
      {visit && (
        <button
          type="button"
          className={styles.nextLink}
          onClick={() => onAdvance("business-automation")}
        >
          See how reminders work <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
    </>
  );
}

function StudioWorkflow() {
  const { visit } = useStudioVisit();
  const appointment = visit ?? sampleVisit;
  const [hasRun, setHasRun] = useState(false);
  const actions = [
    {
      icon: CalendarCheck2,
      title: "Tour request",
      detail: appointment.day + " April at " + appointment.time,
    },
    {
      icon: CalendarDays,
      title: "Studio calendar",
      detail: hasRun ? "30 minutes reserved" : "Reserve a 30-minute slot",
    },
    {
      icon: BellRing,
      title: "Visitor reminder",
      detail: hasRun
        ? "Scheduled for the day before"
        : "Schedule a reminder 24 hours ahead",
    },
  ];
  return (
    <>
      <div className={styles.exampleTitle}>
        <Zap size={20} aria-hidden="true" />
        <h3>Booking workflow</h3>
      </div>
      <ol
        className={styles.workflow}
        aria-live="polite"
        aria-label="Example booking steps"
        data-complete={hasRun}
      >
        {actions.map(({ icon: ActionIcon, title, detail }) => (
          <li key={title}>
            <ActionIcon size={20} aria-hidden="true" />
            <div>
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-slate-600">{detail}</p>
            </div>
            {hasRun && <Check size={18} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <Button
        onClick={() => setHasRun(!hasRun)}
        className="w-full cursor-pointer rounded-lg"
      >
        {hasRun ? (
          <RotateCcw size={16} aria-hidden="true" />
        ) : (
          <Play size={16} aria-hidden="true" />
        )}
        {hasRun ? "Reset example" : "Run example"}
      </Button>
    </>
  );
}

const examples = {
  "web-development": StudioCalendar,
  "ai-solutions": StudioAssistant,
  "business-automation": StudioWorkflow,
};

export function StudioExample({ division }: { division: ServiceDivisionId }) {
  const Example = examples[division];
  const { visit } = useStudioVisit();
  return (
    <figure className={styles.demo}>
      <figcaption>
        Interactive example <span aria-hidden="true" /> Studio tour
      </figcaption>
      <div className={styles.interface}>
        <Example
          key={
            division === "web-development"
              ? division
              : visit
                ? visit.day + visit.time
                : "sample"
          }
        />
      </div>
      <p className="text-center text-xs leading-relaxed text-slate-600">
        {division === "web-development"
          ? "Simulation only. No real booking is made."
          : division === "ai-solutions"
            ? "Sample answers only. No messages are sent."
            : "Simulation only. No calendar or email is connected."}
      </p>
    </figure>
  );
}
