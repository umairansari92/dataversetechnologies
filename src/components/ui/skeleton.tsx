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
        tone === "dark" ? "bg-white/10" : "bg-slate-200",
        className,
      )}
      {...props}
    />
  );
}
