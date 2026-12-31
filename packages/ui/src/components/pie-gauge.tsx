import * as React from "react";
import { cn } from "../lib/utils";

const tones = {
  primary: "stroke-fill-brand-accent",
  highlight: "stroke-fill-highlight-accent",
  success: "stroke-fill-success-accent",
  critical: "stroke-fill-critical-accent",
} as const;

/** Donut completion indicator. Tones match Polaris ProgressBar; track is bg-fill-tertiary. */
export function PieGauge({
  value,
  max = 100,
  size = 56,
  tone = "primary",
  label,
  className,
}: {
  value: number;
  max?: number;
  size?: number;
  tone?: keyof typeof tones;
  label?: string;
  className?: string;
}) {
  const pct = Math.min(1, Math.max(0, value / max));
  const r = 15.9155;
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <svg viewBox="0 0 36 36" width={size} height={size} role="img" aria-label={label ?? `${Math.round(pct * 100)}%`}>
        <circle cx="18" cy="18" r={r} fill="none" stroke="var(--ds-fill-tertiary)" strokeWidth="4" />
        <circle cx="18" cy="18" r={r} fill="none" className={tones[tone]} stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${pct * 100} 100`} transform="rotate(-90 18 18)" />
        <text x="18" y="21" textAnchor="middle" className="fill-[color:var(--ds-content-primary)] text-[8px] font-semibold">{Math.round(pct * 100)}%</text>
      </svg>
      {label ? <span className="text-body-md text-content-secondary">{label}</span> : null}
    </div>
  );
}
