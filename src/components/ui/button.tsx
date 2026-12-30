import { cn } from "@/lib/utils";

export type ButtonVariant =
  "primary" | "secondary" | "outline" | "outlineLight" | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-blue text-background hover:bg-brand-blue-hover shadow-sm focus-visible:ring-brand-sky",
  secondary:
    "bg-brand-navy text-brand-white border border-foreground/15 hover:bg-brand-navy-light focus-visible:ring-brand-sky",
  outline:
    "border border-foreground/25 text-brand-white hover:border-brand-sky hover:bg-foreground/5 focus-visible:ring-brand-sky",
  outlineLight:
    "border border-field text-ink-primary hover:border-brand-blue hover:text-brand-blue bg-surface focus-visible:ring-brand-blue",
  ghost: "text-current hover:bg-foreground/10 focus-visible:ring-brand-sky",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function getButtonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "focus-visible:ring-offset-brand-midnight inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClassName({ variant, size, className })}
      {...props}
    />
  );
}
