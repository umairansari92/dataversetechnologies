"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ServiceDivisionId } from "@/lib/site-config";
import { PreviewDialog } from "./preview-dialog";
import { InquiryForm } from "./inquiry-form";

interface BriefProps {
  division?: ServiceDivisionId;
  placement?: "navigation" | "hero" | "service";
}
export function ProjectBrief({ division, placement = "hero" }: BriefProps) {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={placement === "navigation" ? "action bright" : "action"}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {placement === "service"
          ? "Discuss this service"
          : placement === "navigation"
            ? "Get a Quote"
            : "Start a Project"}{" "}
        <ArrowUpRight aria-hidden="true" />
      </button>
      {isOpen && (
        <PreviewDialog
          title="Tell us about your project"
          wide
          onDismiss={() => setOpen(false)}
        >
          <InquiryForm division={division} />
        </PreviewDialog>
      )}
    </>
  );
}
