import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { processPhases } from "@/lib/public-content";
import { Timeline } from "./timeline";
import styles from "./sections.module.css";

export function ProcessSection({ detailed = false }: { detailed?: boolean }) {
  return (
    <section id="process" className="band" aria-labelledby="process-heading">
      <div className="frame split">
        <div className={styles.sticky}>
          <p className="lens">Our process</p>
          <h2 id="process-heading" className="heading">
            From a first call to a working product.
          </h2>
          <p className="lead">
            You see the work at each step, try it with your own examples and decide when
            it’s ready to launch.
          </p>
          {!detailed && (
            <Link className="jump mt-5" href="/process">
              See project milestones <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </div>
        <Timeline>
          {processPhases.map((phase) => (
            <li key={phase.stepNumber}>
              <span aria-hidden="true">{phase.stepNumber}</span>
              <h3 className="subheading">{phase.title}</h3>
              <p className="reveal">{phase.summary}</p>
              {detailed && (
                <details>
                  <summary>What you review</summary>
                  <p>{phase.clientCollaboration}</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
                    {phase.keyOutputs.map((output) => (
                      <li key={output}>{output}</li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
