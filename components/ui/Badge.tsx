import type { ReactNode } from "react";

type BadgeVariant = "neutral" | "brand" | "success" | "warning" | "error";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  mono?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-surface-subtle text-ink-secondary border-border-subtle",
  brand: "bg-brand-subtle text-brand-text border-brand-border",
  success:
    "bg-[var(--color-success-bg)] text-[var(--color-success)] border-[var(--color-success-border)]",
  warning:
    "bg-[var(--color-warning-bg)] text-[var(--color-warning)] border-[var(--color-warning-border)]",
  error:
    "bg-[var(--color-error-bg)] text-[var(--color-error)] border-[var(--color-error-border)]",
};

export function Badge({
  children,
  variant = "neutral",
  mono = false,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium leading-4 ${
        mono ? "font-mono tracking-tight" : ""
      } ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
