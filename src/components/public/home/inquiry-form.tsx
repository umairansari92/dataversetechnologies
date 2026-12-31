"use client";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, LoaderCircle } from "lucide-react";
import {
  budgets,
  checkInquiry,
  composeDraft,
  interests,
  limits,
  type Issues,
  type Inquiry,
} from "@/lib/inquiry";
import {
  siteConfig,
  serviceDivisions,
  type ServiceDivisionId,
} from "@/lib/site-config";
import styles from "./inquiry.module.css";

const fields = [
  { key: "fullName", title: "Full name", type: "text", auto: "name" },
  { key: "email", title: "Business email", type: "email", auto: "email" },
  {
    key: "mobileNumber",
    title: "Mobile number",
    type: "tel",
    auto: "tel",
    optional: true,
  },
  {
    key: "company",
    title: "Company name",
    type: "text",
    auto: "organization",
    optional: true,
  },
  { key: "interest", title: "Service interest", choices: interests },
  { key: "budget", title: "Budget (USD)", choices: budgets, optional: true },
  { key: "description", title: "Project description" },
] as const;

function Review({ draft, edit }: { draft: string; edit: () => void }) {
  const contact = siteConfig.provisionalContact;
  const encoded = encodeURIComponent(draft);
  const heading = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <div className="enter">
      <p role="status" tabIndex={-1} ref={heading} className="text-lg font-medium">
        Your draft is ready. Nothing has been sent.
      </p>
      <p className="lead">
        Check the details, then send the message in your email app or WhatsApp. You can
        also copy the text below.
      </p>
      <p
        className="border-foreground/20 bg-foreground/5 my-5 max-h-[32dvh] overflow-auto rounded-xl border p-5 [overflow-wrap:anywhere] whitespace-pre-wrap"
        tabIndex={0}
      >
        {draft}
      </p>
      <div className="flex flex-wrap gap-3">
        <a
          className="action primary"
          href={
            "mailto:" + contact.email + "?subject=Project%20inquiry&body=" + encoded
          }
        >
          <Mail aria-hidden="true" />
          Open email
        </a>
        <a
          className="action"
          href={contact.whatsAppUrl + "&text=" + encoded}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle aria-hidden="true" />
          WhatsApp
        </a>
      </div>
      <button className="jump mt-3" type="button" onClick={edit}>
        Edit brief
      </button>
    </div>
  );
}

export function InquiryForm({ division }: { division?: ServiceDivisionId }) {
  const prefix = useId();
  const [draft, setDraft] = useState("");
  const [errors, setErrors] = useState<Issues>({});
  const [pending, setPending] = useState(false);
  const [warning, setWarning] = useState("");
  const request = useRef<AbortController | null>(null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => () => request.current?.abort(), []);
  const selected = serviceDivisions.find((offering) => offering.id === division)?.title;
  function focus(name: keyof Inquiry) {
    requestAnimationFrame(() => {
      const control = form.current?.elements.namedItem(name);
      if (control instanceof HTMLElement) control.focus();
    });
  }
  async function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const result = checkInquiry(Object.fromEntries(new FormData(event.currentTarget)));
    setWarning("");
    if (!result.ok) {
      setErrors(result.errors);
      const first = fields.find(({ key }) => result.errors[key]);
      if (first) focus(first.key);
      else setWarning("Please reload and try again.");
      return;
    }
    setErrors({});
    setPending(true);
    const controller = new AbortController();
    request.current = controller;
    try {
      const response = await fetch("/api/drafts/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.inquiry),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(9000)]),
      });
      if (response.status === 429) {
        setWarning("Too many tries. Wait a minute or email us directly.");
        return;
      }
      if (!response.ok) throw new Error("Draft check failed");
      const body: unknown = await response.json();
      if (
        typeof body !== "object" ||
        !body ||
        !("success" in body) ||
        body.success !== true ||
        !("data" in body) ||
        typeof body.data !== "object" ||
        !body.data ||
        !("valid" in body.data) ||
        body.data.valid !== true
      )
        throw new Error("Unexpected response");
      setDraft(composeDraft(result.inquiry));
    } catch {
      if (!controller.signal.aborted)
        setWarning(
          "We couldn’t check your draft. Try again or email us directly. Nothing was sent.",
        );
    } finally {
      request.current = null;
      setPending(false);
    }
  }
  return (
    <div>
      {draft && (
        <Review
          draft={draft}
          edit={() => {
            setDraft("");
            focus("description");
          }}
        />
      )}
      <form
        ref={form}
        method="post"
        hidden={!!draft}
        noValidate
        onSubmit={review}
        className={styles.form}
      >
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          hidden
          aria-hidden="true"
        />
        <fieldset disabled={pending}>
          <legend className="sr-only">Project inquiry</legend>
          {fields.map((field) => {
            const { key, title } = field;
            const optional = "optional" in field && field.optional;
            const common = {
              name: key,
              id: prefix + key,
              required: !optional,
              "aria-invalid": !!errors[key],
              "aria-describedby": errors[key] ? prefix + key + "-error" : undefined,
            };
            return (
              <div
                key={key}
                className={key === "description" ? styles.wide : undefined}
              >
                <label htmlFor={common.id}>
                  {title}
                  {optional && <span> (optional)</span>}
                </label>
                {"choices" in field ? (
                  <select
                    {...common}
                    defaultValue={key === "interest" ? (selected ?? "") : ""}
                  >
                    <option value="">
                      {optional ? "Prefer not to say" : "Choose a service"}
                    </option>
                    {field.choices.map((choice) => (
                      <option key={choice}>{choice}</option>
                    ))}
                  </select>
                ) : key === "description" ? (
                  <textarea
                    {...common}
                    rows={4}
                    maxLength={limits[key]}
                    placeholder="What takes too much time today? What would you like to change?"
                  />
                ) : (
                  <input
                    {...common}
                    type={field.type}
                    autoComplete={field.auto}
                    maxLength={limits[key]}
                  />
                )}
                {errors[key] && <p id={common.id + "-error"}>{errors[key]}</p>}
              </div>
            );
          })}
        </fieldset>
        <p className="text-muted my-4 text-sm leading-relaxed">
          We check the draft on our server without saving it. You send it yourself.
          Leave out passwords and sensitive details.{" "}
          <Link href="/privacy-policy" className="underline">
            Privacy
          </Link>
        </p>
        {warning && (
          <p role="alert" className="text-error mb-4">
            {warning}{" "}
            <a
              className="underline"
              href={"mailto:" + siteConfig.provisionalContact.email}
            >
              {siteConfig.provisionalContact.email}
            </a>
          </p>
        )}
        <button
          type="submit"
          className="action primary"
          disabled={pending}
          aria-live="polite"
        >
          {pending ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              Checking draft
            </>
          ) : (
            <>
              Review brief <ArrowRight aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
