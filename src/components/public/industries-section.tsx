"use client";
import { useState } from "react";
import Link from "next/link";
import { industriesServed } from "@/lib/site-config";

const useCases: Record<string, string> = {
  smbs: "A repair shop can log a job once, then let customers check its status from a link on their phone.",
  startups:
    "A startup can test its idea with a working signup, onboarding flow, and customer dashboard before investing in more features.",
  education:
    "A school can give parents one place to apply, upload documents, and follow the progress of an admission.",
  ecommerce:
    "An online store can answer delivery questions from live order data and send returns to a staff member for review.",
  "professional-services":
    "A consultant can collect a brief, offer appointment times, and send a reminder from a single form.",
  "international-and-agencies":
    "An agency can give each client a private space to review work, leave feedback, and approve a release.",
};
export function IndustriesSection() {
  const [selected, setSelected] = useState("smbs");
  return (
    <section
      id="industries"
      className="band paper"
      aria-labelledby="industries-heading"
    >
      <div className="frame split">
        <div>
          <p className="lens">Industries</p>
          <h2 id="industries-heading" className="heading">
            Who we work with
          </h2>
          <p className="text-ink-secondary mt-3">Pick an industry to see an example.</p>
          <Link href="/industries" className="jump mt-4">
            Explore industries
          </Link>
        </div>
        <div>
          <div
            role="group"
            aria-label="Industry examples"
            className="flex flex-wrap gap-2.5"
          >
            {industriesServed.map((industry) => (
              <button
                type="button"
                key={industry.id}
                aria-pressed={selected === industry.id}
                onClick={() => setSelected(industry.id)}
                className="focus-visible:outline-brand-blue aria-pressed:border-brand-navy aria-pressed:bg-brand-navy cursor-pointer rounded-lg border border-slate-300 px-3.5 py-3 text-sm hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:text-white"
              >
                {industry.title}
              </button>
            ))}
          </div>
          <p
            key={selected}
            aria-live="polite"
            className="enter text-brand-navy mt-7 min-h-22 border-l-2 border-blue-600 pl-5 text-lg leading-relaxed"
          >
            {useCases[selected]}
          </p>
        </div>
      </div>
    </section>
  );
}
