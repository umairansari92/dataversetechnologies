import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { serviceDivisions } from "@/lib/site-config";
import { ServiceDirectory } from "./services/service-directory";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading">
      <div className="frame split pt-[var(--section)] pb-12">
        <div className="reveal">
          <p className="lens">Services</p>
          <h2 className="heading" id="services-heading">
            What gets in your customers’ way?
          </h2>
          <Link href="/services" className="jump mt-5">
            Compare all services <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <nav aria-label="Jump to a service division">
          {serviceDivisions.map((division, index) => (
            <a
              key={division.id}
              href={"#division-" + division.id}
              className="group flex items-center gap-4 border-b border-white/15 py-5 hover:text-sky-200"
            >
              <span className="font-mono text-sm text-sky-300">{division.number}</span>
              <span className="text-lg tracking-tight sm:text-xl">
                {
                  [
                    "They can’t book online",
                    "They’re waiting for an answer",
                    "They keep chasing updates",
                  ][index]
                }
              </span>
              <ArrowDownRight
                className="ml-auto shrink-0 transition-transform group-hover:translate-y-1"
                size={19}
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
      </div>
      <ServiceDirectory />
    </section>
  );
}
