import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "dark" | "light";
}

/**
 * Lightweight, accessible placeholder for asynchronous content areas.
 * Replaces the legacy blocking global rotating-image preloader.
 */
export function Skeleton({ tone = "dark", className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md",
        tone === "dark" ? "bg-foreground/10" : "bg-surface",
        className,
      )}
      {...props}
    />
  );
}
