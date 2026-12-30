"use client";
import { useState } from "react";
import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PreviewDialog } from "./preview-dialog";
import styles from "./demos.module.css";

const choiceStyle =
  "rounded-xl border border-foreground/20 px-3 py-2.5 text-sm hover:bg-foreground/10 aria-pressed:border-accent aria-pressed:bg-accent/10";
const colors = [
  { label: "Indigo", hex: "#5343b6" },
  { label: "Forest", hex: "#19624f" },
  { label: "Rust", hex: "#9d4127" },
  { label: "Ink", hex: "#222331" },
] as const;
function SampleResume() {
  return (
    <span className={styles.paper}>
      <span className={styles.paperName}>Sara Malik</span>
      <span className={styles.role}>Product Designer</span>
      <span className={styles.contact}>Karachi, Pakistan · sara@example.com</span>
      <b>Profile</b>
      <span>
        I design digital tools for busy teams, with a focus on scheduling and
        communication.
      </span>
      <b>Experience</b>
      <strong>Product Designer / Field Studio</strong>
      <span>
        Designed a scheduling tool that helps clinics manage appointments and follow up
        with patients.
      </span>
      <b>Skills</b>
      <span>User research · Prototyping · Design systems</span>
    </span>
  );
}
function ResumeCover() {
  return (
    <span aria-hidden="true" className={cn(styles.art, styles.product)}>
      <span className={styles.cvBrand}>
        <span className={styles.cvMark}>C</span>CVifyPro
      </span>
      <span className={styles.productView}>
        <span className={styles.miniSidebar}>
          <b>Resume builder</b>
          <span className={styles.miniActive}>Personal details</span>
          <span>Experience</span>
          <span>Education</span>
          <span>Skills</span>
        </span>
        <span className={styles.miniResume}>
          <SampleResume />
        </span>
      </span>
    </span>
  );
}
function FarmCover() {
  return (
    <span className={cn(styles.art, styles.farm)} aria-hidden="true">
      <Image
        src="/home/pasture.webp"
        alt=""
        fill
        sizes="(max-width: 767px) 90vw, (max-width: 1280px) 46vw, 600px"
      />
      <span className={styles.farmTitle}>
        Ansari
        <br />
        Cattle Farm
      </span>
      <span className={styles.farmChat}>
        <MessageCircle className="size-[3cqw]" />
        Plan your visit
      </span>
    </span>
  );
}
function ResumeDemo() {
  const [layout, setLayout] = useState("Modern");
  const [color, setColor] = useState<string>(colors[0].hex);
  return (
    <>
      <p className="text-detail mb-6">
        Try different layouts and colors on a sample resume.
      </p>
      <div className="grid items-start gap-5 sm:grid-cols-[1fr_2fr]">
        <div>
          <fieldset>
            <legend className="mb-2 font-medium">Layout</legend>
            <div className="flex flex-wrap gap-2 sm:flex-col">
              {["Modern", "Classic", "Compact"].map((name) => (
                <button
                  key={name}
                  className={choiceStyle}
                  aria-pressed={layout === name}
                  onClick={() => setLayout(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-5">
            <legend className="mb-3 font-medium">Accent color</legend>
            <div className="flex flex-wrap gap-2">
              {colors.map((accent) => (
                <button
                  key={accent.hex}
                  className="border-foreground/40 grid size-9 place-items-center rounded-full border"
                  style={{ backgroundColor: accent.hex }}
                  aria-label={accent.label}
                  aria-pressed={color === accent.hex}
                  onClick={() => setColor(accent.hex)}
                >
                  {color === accent.hex && <Check size={18} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div
          className={cn(
            "[container-type:inline-size] overflow-hidden rounded-xl",
            layout === "Classic" && styles.classic,
            layout === "Compact" && styles.compact,
          )}
          style={{ ["--resume-accent" as string]: color }}
        >
          <SampleResume />
        </div>
      </div>
    </>
  );
}
function FarmDemo() {
  const [visit, setVisit] = useState<string[]>([]);
  const [animal, day, time] = visit;
  const prompt = !animal
    ? "Welcome to Ansari Cattle Farm. What would you like to see?"
    : !day
      ? "When would you like to visit?"
      : !time
        ? "Which time works best?"
        : "Your sample visit request is ready. The farm would confirm availability.";
  const options = !animal
    ? ["Sahiwal cow", "Cholistani bull", "Farm tour"]
    : !day
      ? ["Tomorrow", "This weekend"]
      : !time
        ? ["10 AM", "4 PM"]
        : [];
  return (
    <>
      <p className="text-detail mb-5">
        Booking assistant simulation. These listings are examples and no visit will be
        booked.
      </p>
      <Image
        src="/home/pasture.webp"
        alt="Brown and white cattle in a pasture at sunset"
        width={768}
        height={512}
        className="mb-5 h-36 w-full rounded-xl object-cover object-[center_35%]"
      />
      <div aria-live="polite">
        {visit.length > 0 && (
          <p className="bg-surface mb-3 ml-auto w-fit rounded-2xl px-4 py-3">
            {visit.join(" · ")}
          </p>
        )}
        <p className="bg-brand-navy mb-4 w-fit rounded-2xl p-4">{prompt}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((answer) => (
          <button
            key={answer}
            className={choiceStyle}
            onClick={() => setVisit([...visit, answer])}
          >
            {answer}
          </button>
        ))}
      </div>
      {visit.length > 0 && (
        <div className="text-accent mt-4 flex gap-5 text-sm">
          <button
            className="py-2 hover:underline"
            onClick={() => setVisit(visit.slice(0, -1))}
          >
            Back
          </button>
          <button className="py-2 hover:underline" onClick={() => setVisit([])}>
            Restart demo
          </button>
        </div>
      )}
    </>
  );
}

export function ProjectDemo({ kind }: { kind: "resume" | "farm" }) {
  const [isOpen, setOpen] = useState(false);
  const isResume = kind === "resume";
  const title = isResume ? "CVifyPro" : "Ansari Cattle Farm";
  return (
    <div className="min-w-0">
      <button
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group focus-visible:outline-brand-sky w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {isResume ? <ResumeCover /> : <FarmCover />}
        <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="font-display group-hover:text-accent text-xl font-semibold tracking-tight">
            {title}
          </span>
          <span className="text-detail text-sm">
            {isResume ? "Resume builder" : "AI booking assistant"}
          </span>
        </span>
      </button>
      {isOpen && (
        <PreviewDialog title={title} wide={isResume} onDismiss={() => setOpen(false)}>
          {isResume ? <ResumeDemo /> : <FarmDemo />}
        </PreviewDialog>
      )}
    </div>
  );
}
