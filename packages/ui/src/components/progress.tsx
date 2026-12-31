import * as React from "react";
import { cn } from "../lib/utils";

const tones = {
  primary: "bg-fill-brand-accent",
  highlight: "bg-fill-highlight-accent",
  success: "bg-fill-success-accent",
  critical: "bg-fill-critical-accent",
} as const;

/** Linear progress. Tones and track match Polaris ProgressBar: bg-fill-tertiary track + accent indicator. */
export function Progress({
  value,
  max = 100,
  tone = "primary",
  showLabel,
  label,
  className,
}: {
  value: number;
  max?: number;
  /** Polaris ProgressBar tones: primary (brand accent), highlight, success, critical. */
  tone?: keyof typeof tones;
  showLabel?: boolean;
  label?: string;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn("flex w-full items-center gap-2.5", className)}>
      <div role="progressbar" aria-label={label ?? "Progress"} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="h-1.5 w-full overflow-hidden rounded-full bg-fill-tertiary">
        <div className={cn("h-full rounded-full transition-[width] [transition-duration:var(--motion-slow)]", tones[tone])} style={{ width: `${pct}%` }} />
      </div>
      {showLabel ? <span className="shrink-0 text-body-sm text-content-tertiary">{Math.round(pct)}%</span> : null}
    </div>
  );
}
