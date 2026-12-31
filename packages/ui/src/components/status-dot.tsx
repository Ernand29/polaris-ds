import * as React from "react";
import { cn } from "../lib/utils";

const tones = {
  active: "bg-status-success",
  neutral: "bg-fill-active",
  locked: "bg-status-critical",
  warning: "bg-status-warning",
  info: "bg-highlight",
} as const;

/** Small dot with a label: Active, Draft, Selling locked, Attention. */
export function StatusDot({
  tone = "active",
  children,
  className,
}: {
  tone?: keyof typeof tones;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-body-md text-content-primary", className)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", tones[tone])} />
      {children}
    </span>
  );
}
