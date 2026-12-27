import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-blue text-brand-white hover:bg-brand-blue-hover focus-visible:ring-brand-sky",
  secondary:
    "bg-brand-navy text-brand-white border border-white/15 hover:bg-brand-navy-light focus-visible:ring-brand-sky",
  outline:
    "border border-brand-slate/40 text-current hover:border-brand-blue hover:text-brand-blue focus-visible:ring-brand-blue",
  ghost: "text-current hover:bg-white/10 focus-visible:ring-brand-sky",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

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
      className={cn(
        "focus-visible:ring-offset-brand-midnight inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    />
  );
}
