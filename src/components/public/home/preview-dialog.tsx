"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DialogProps {
  title: string;
  children: ReactNode;
  onDismiss: () => void;
  wide?: boolean;
}
export function PreviewDialog({ title, children, onDismiss, wide }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  useEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.showModal();
    return () => {
      panel.close();
      document.body.style.overflow = overflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby={headingId}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onDismiss();
      }}
      className={cn(
        "bg-brand-midnight text-brand-white [&_:focus-visible]:outline-brand-sky border-foreground/15 fixed inset-0 m-auto max-h-[90dvh] w-[92%] max-w-lg overscroll-contain rounded-3xl border p-5 shadow-2xl backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm sm:p-8 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_button]:cursor-pointer",
        wide && "max-w-3xl",
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2
          id={headingId}
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {title}
        </h2>
        <button
          type="button"
          aria-label="Close"
          className="border-foreground/20 hover:bg-foreground/10 grid size-11 shrink-0 place-items-center rounded-full border"
          onClick={onDismiss}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
