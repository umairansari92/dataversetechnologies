"use client";
import { useState } from "react";
import { Mail, MessageCircle, MessagesSquare } from "lucide-react";
import { Button, getButtonClassName } from "@/components/ui/button";
import {
  serviceDivisions,
  siteConfig,
  type ServiceDivisionId,
} from "@/lib/site-config";
import { PreviewDialog } from "./preview-dialog";

interface BriefProps {
  division?: ServiceDivisionId;
  placement?: "navigation" | "hero" | "service";
}
function BriefEditor({ division }: { division?: ServiceDivisionId }) {
  const [selectedId, selectDivision] = useState<string>(division ?? "unsure");
  const [notes, setNotes] = useState("");
  const [isReviewing, setReviewing] = useState(false);
  const selected = serviceDivisions.find((choice) => choice.id === selectedId);
  if (isReviewing) {
    const message = [
      "Hi Umair,",
      selected
        ? "I’d like to discuss " + selected.title + " for my business."
        : "I’d like help deciding what to build for my business.",
      notes.trim(),
      "Could we talk about next steps?",
    ]
      .filter(Boolean)
      .join("\n\n");
    const contact = siteConfig.provisionalContact;
    const encoded = encodeURIComponent(message.toWellFormed());
    return (
      <div>
        <p role="status" className="text-slate-300">
          Review your draft. You decide when to send it in WhatsApp or your email app.
        </p>
        <p className="my-5 max-h-[32dvh] overflow-auto rounded-xl border border-white/15 bg-black/20 p-4 [overflow-wrap:anywhere] whitespace-pre-wrap">
          {message}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={contact.whatsAppUrl + "&text=" + encoded}
            target="_blank"
            rel="noopener noreferrer"
            className={getButtonClassName({ className: "rounded-xl" })}
          >
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={
              "mailto:" + contact.email + "?subject=Project%20inquiry&body=" + encoded
            }
            className={getButtonClassName({
              variant: "outline",
              className: "rounded-xl",
            })}
          >
            <Mail size={18} aria-hidden="true" />
            Email
          </a>
        </div>
        <button
          type="button"
          className="mt-5 text-sky-300 hover:underline"
          onClick={() => setReviewing(false)}
        >
          Edit brief
        </button>
      </div>
    );
  }
  return (
    <div>
      <fieldset>
        <legend className="mb-3 text-slate-300">What can we help you with?</legend>
        <div className="flex flex-wrap gap-2">
          {[...serviceDivisions, { id: "unsure", title: "Help me decide" }].map(
            (choice) => (
              <label
                key={choice.id}
                className="cursor-pointer rounded-xl border border-white/20 px-3 py-3 text-sm hover:bg-white/10 has-checked:border-sky-400 has-checked:bg-sky-400/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky-400"
              >
                <input
                  className="sr-only"
                  name="project-type"
                  type="radio"
                  checked={selectedId === choice.id}
                  onChange={() => selectDivision(choice.id)}
                />
                {choice.title}
              </label>
            ),
          )}
        </div>
      </fieldset>
      <label className="mt-6 block">
        What would you like to make easier?
        <textarea
          className="mt-2 w-full rounded-xl border border-white/25 bg-black/15 p-4 placeholder:text-slate-400"
          rows={4}
          maxLength={550}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="I’d like customers to book a visit without having to call."
        />
      </label>
      <p className="mb-5 text-sm text-slate-400">
        Optional. Leave out private information.
      </p>
      <Button onClick={() => setReviewing(true)} className="rounded-xl">
        Review brief
      </Button>
    </div>
  );
}

export function ProjectBrief({ division, placement = "hero" }: BriefProps) {
  const [isOpen, setOpen] = useState(false);
  const isNavigation = placement === "navigation",
    isService = placement === "service";
  return (
    <>
      <Button
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        size={isNavigation ? "md" : "lg"}
        variant={isNavigation ? "outline" : isService ? "outlineLight" : "primary"}
        className={
          isNavigation
            ? "cursor-pointer rounded-xl px-3 sm:px-4"
            : "cursor-pointer rounded-xl px-2 text-sm tracking-tight min-[380px]:px-4 min-[380px]:tracking-normal lg:px-5 lg:text-base"
        }
      >
        {isNavigation ? (
          <>
            <MessagesSquare
              aria-hidden="true"
              size={17}
              className="hidden min-[400px]:block"
            />
            Let’s talk
          </>
        ) : isService ? (
          "Discuss this service"
        ) : (
          "Start Your Project"
        )}
      </Button>
      {isOpen && (
        <PreviewDialog title="Start Your Project" onDismiss={() => setOpen(false)}>
          <BriefEditor division={division} />
        </PreviewDialog>
      )}
    </>
  );
}
