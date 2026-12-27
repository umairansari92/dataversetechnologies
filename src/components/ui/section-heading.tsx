import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDarkSurface = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl space-y-4",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "text-xs font-semibold tracking-[0.18em] uppercase",
          isDarkSurface ? "text-brand-sky" : "text-brand-blue",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "font-display text-3xl font-bold tracking-tight sm:text-4xl",
          isDarkSurface ? "text-brand-white" : "text-ink-primary",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "text-base leading-relaxed sm:text-lg",
            isDarkSurface ? "text-brand-slate" : "text-ink-secondary",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
