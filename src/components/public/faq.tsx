import { Plus } from "lucide-react";
import type { ServiceFaq } from "@/lib/public-content";
import styles from "./sections.module.css";

const questions: ServiceFaq[] = [
  {
    question: "Can you improve our existing website?",
    answer:
      "Yes. Send a link and tell us where people get stuck. We can update a single page, rebuild a booking flow or modernize the whole site while keeping useful content and URLs.",
  },
  {
    question: "Can you build a custom application for our team?",
    answer:
      "Yes. Walk us through one job from start to finish. We can map who needs access, where the information comes from and what belongs in a first version of your portal or business application.",
  },
  {
    question: "What if an AI assistant can’t answer?",
    answer:
      "We can limit replies to sources you approve. When it can’t find an answer, the assistant can pass the question and relevant context to your team.",
  },
  {
    question: "Can you automate a workflow we already use?",
    answer:
      "We first check the tools you rely on and the access each one supports. A good starting point is a recurring job like turning a confirmed order into a task and a customer update.",
  },
  {
    question: "How do you estimate cost and timing?",
    answer:
      "We agree on the smallest useful release, review the integrations involved and list what needs testing. You can review the scope, milestones and estimate before development begins.",
  },
  {
    question: "Do you work with businesses outside Pakistan?",
    answer:
      "Yes. We work remotely with businesses and agencies worldwide. We can agree on meeting times and share previews for review in your time zone.",
  },
  {
    question: "How do we get started?",
    answer:
      "Choose Let’s talk and tell us what you want to change. Review the brief and send it by email or WhatsApp. You can start with a single problem, even if you’re unsure which service fits.",
  },
];
export function FAQ({ items = questions }: { items?: readonly ServiceFaq[] }) {
  return (
    <section className="band" id="faq" aria-labelledby="faq-heading">
      <div className="frame split">
        <div>
          <p className="lens">FAQ</p>
          <h2 className="heading" id="faq-heading">
            Common questions
          </h2>
        </div>
        <div className={styles.faq}>
          {items.map(({ question, answer }) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={22} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
