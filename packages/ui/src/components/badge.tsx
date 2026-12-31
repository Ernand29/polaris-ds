import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1 whitespace-nowrap rounded-badge px-2 text-button-sm font-medium", {
  variants: {
    tone: {
      neutral: "bg-fill text-content-secondary",
      success: "bg-fill-success text-content-success-secondary",
      info: "bg-fill-info text-content-info-secondary",
      warning: "bg-fill-warning text-content-warning-secondary",
      critical: "bg-fill-critical text-content-critical-secondary",
      caution: "bg-fill-caution text-content-caution-secondary",
      ai: "bg-surface-ai text-content-ai",
      accent: "bg-accent text-content-on-accent",
    },
    size: { sm: "h-5", md: "h-6" },
  },
  defaultVariants: { tone: "neutral", size: "sm" },
});

/** Short status label on a soft status surface (Paid, Pending, Refunded, Draft). */
export function Badge({ tone, size, className, ...props }: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone, size }), className)} {...props} />;
}
