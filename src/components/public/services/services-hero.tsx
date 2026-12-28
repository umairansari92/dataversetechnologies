import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Layers } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getButtonClassName } from "@/components/ui/button";
import { serviceDivisions } from "@/lib/site-config";
import { ServiceStack } from "./service-stack";
import styles from "./services.module.css";

export function ServicesHero() {
  return (
    <section aria-labelledby="services-heading" className={styles.hero}>
      <Container className="px-[5.5%] lg:px-8">
        <div className={styles.intro}>
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2.5 text-base font-medium text-sky-300">
              <Layers size={20} strokeWidth={1.7} aria-hidden="true" />
              Our services
            </p>
            <h1 id="services-heading" className={styles.headline}>
              Websites, AI agents
              <br />
              &amp; automation<span className="text-brand-sky">.</span>
            </h1>
            <p className="mt-6 max-w-[29rem] text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed">
              Let customers book online, get answers after hours and track orders
              without making a phone call.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm min-[370px]:gap-x-5 sm:gap-x-7 sm:text-base">
              <a
                href="#division-web-development"
                className={getButtonClassName({
                  size: "lg",
                  className:
                    "rounded-xl px-3 text-sm min-[370px]:px-4 sm:px-5 sm:text-base",
                })}
              >
                Explore services <ArrowDown size={18} aria-hidden="true" />
              </a>
              <Link
                href="/process"
                className="inline-flex min-h-12 items-center gap-1.5 font-medium transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Our process{" "}
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="hidden min-[355px]:inline"
                />
              </Link>
            </div>
          </div>
          <ServiceStack />
        </div>
        <nav className={styles.directory} aria-label="Jump to a service division">
          {serviceDivisions.map((division) => (
            <a
              key={division.id}
              href={"#division-" + division.id}
              data-division={division.id}
            >
              <span
                className="font-mono text-sm font-normal tracking-tight text-sky-300"
                aria-hidden="true"
              >
                {division.number}
              </span>
              {division.title}
              <ArrowDownRight size={20} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </Container>
    </section>
  );
}
