import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Inbox,
  MessageSquareText,
  Play,
  Send,
  Workflow,
} from "lucide-react";
import styles from "./demos.module.css";

// On stacked layouts, bring the result into view without moving keyboard focus.
function useDemoResult<T extends HTMLElement>(result: string) {
  const panel = useRef<T>(null);
  useEffect(() => {
    if (result && window.matchMedia("(max-width: 56rem)").matches) {
      panel.current?.scrollIntoView({ block: "nearest" });
    }
  }, [result]);
  return panel;
}

const inquiries = [
  {
    label: "Client portal",
    text: "We need a web app where clients can sign in, review project updates and download their invoices.",
    team: "Web Applications",
    task: "Plan a secure client portal",
    reply: "Do you already use invoicing software that the portal should connect to?",
  },
  {
    label: "Support chatbot",
    text: "We want a chatbot that answers questions from our help center and passes complex requests to our team.",
    team: "Chatbot Development",
    task: "Review support content and handoff rules",
    reply:
      "Can you share your help center and tell us which questions should go to a person?",
  },
  {
    label: "SaaS product",
    text: "We’re turning our internal tool into a subscription product. Each client needs a separate workspace.",
    team: "SaaS Development",
    task: "Scope workspaces and subscriptions",
    reply: "How many plans do you need, and which features should each plan include?",
  },
] as const;

export function AutomationDemo() {
  const [example, select] = useState<(typeof inquiries)[number]>(inquiries[0]);
  const [processed, run] = useState(false);
  const output = useDemoResult<HTMLOListElement>(processed ? example.label : "");
  const steps = [
    { label: "Assign the inquiry", value: example.team },
    { label: "Create a task", value: example.task },
    { label: "Draft a reply for review", value: example.reply },
  ];
  return (
    <div className={styles.canvas}>
      <div className={styles.top}>
        <h2>
          <Workflow />
          Inquiry routing
        </h2>
        <small>Simulated AI workflow</small>
      </div>
      <div className={styles.split}>
        <div>
          <h3>Choose an incoming message</h3>
          <div className={styles.chips} role="group" aria-label="Example inquiries">
            {inquiries.map((inquiry) => (
              <button
                type="button"
                key={inquiry.label}
                aria-pressed={inquiry === example}
                onClick={() => {
                  if (inquiry !== example) {
                    select(inquiry);
                    run(false);
                  }
                }}
              >
                {inquiry.label}
              </button>
            ))}
          </div>
          <div className={styles.inbox}>
            <Inbox />
            <p>{example.text}</p>
          </div>
          <button
            type="button"
            className={styles.primary}
            onClick={() => run(!processed)}
          >
            {processed ? "Reset workflow" : "Run automation"}
            {processed ? <ArrowRight /> : <Play />}
          </button>
        </div>
        <div>
          <h3>What your team gets</h3>
          <ol
            ref={output}
            className={styles.steps}
            data-processed={processed}
            aria-live="polite"
          >
            {steps.map((step, index) => (
              <li key={step.label}>
                <span>{processed ? <Check /> : index + 1}</span>
                <div>
                  {step.label}
                  {processed && <p>{step.value}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

const answers = [
  {
    question: "What can you build for my business?",
    reply:
      "We build web applications, AI automations, chatbots and SaaS products. What would you like to explore first?",
  },
  {
    question: "Can you build a client portal?",
    reply:
      "Yes. We can give each client a secure login, project updates and access to their own invoices. What should a client see first?",
  },
  {
    question: "Can I automate new inquiries?",
    reply:
      "Yes. We can sort incoming messages, assign them to your team and prepare replies for approval. Try AI Automation to see an example.",
  },
  {
    question: "Can a chatbot use my documents?",
    reply:
      "Yes. It can use your approved guides and direct questions it can’t answer to a team member. You choose which documents it can access.",
  },
  {
    question: "Can you build a subscription app?",
    reply:
      "Yes. We can build separate workspaces, user roles and subscription plans. Open SaaS Development to try changing a plan.",
  },
] as const;

export function ChatbotDemo() {
  const [chat, choose] = useState<(typeof answers)[number]>(answers[0]);
  const output = useDemoResult<HTMLDivElement>(
    chat === answers[0] ? "" : chat.question,
  );
  return (
    <div className={styles.canvas}>
      <div className={styles.top}>
        <h2>
          <MessageSquareText />
          DataVerse assistant
        </h2>
        <small>Preset replies</small>
      </div>
      <div className={styles.split}>
        <div>
          <h3>Ask about our services</h3>
          <div className={styles.questions} role="group" aria-label="Choose a question">
            {answers.slice(1).map((answer) => (
              <button
                type="button"
                key={answer.question}
                aria-pressed={answer === chat}
                onClick={() => choose(answer)}
              >
                {answer.question}
                <Send />
              </button>
            ))}
          </div>
        </div>
        <div ref={output} className={styles.thread} aria-live="polite">
          <div key={chat.question}>
            <p>{chat.question}</p>
            <div>
              <Bot />
              <p>{chat.reply}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
