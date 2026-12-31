import * as React from "react";
import { cn } from "../lib/utils";

/** Half-circle meter for store health or usage. Arc tones are the Polaris accent fills (success / caution / critical). */
export function Gauge({ value, max = 100, label, className }: { value: number; max?: number; label?: string; className?: string }) {
  const pct = Math.min(1, Math.max(0, value / max));
  const r = 40;
  const len = Math.PI * r;
  const tone = pct >= 0.8 ? "text-fill-success-accent" : pct >= 0.5 ? "text-fill-caution-accent" : "text-fill-critical-accent";
  return (
    <div className={cn("inline-flex flex-col items-center gap-1", className)}>
      <svg viewBox="0 0 100 56" className="w-28" role="img" aria-label={label ?? `${Math.round(pct * 100)}%`}>
        <path d="M10 50a40 40 0 0 1 80 0" fill="none" stroke="var(--ds-fill-tertiary)" strokeWidth="9" strokeLinecap="round" />
        <path d="M10 50a40 40 0 0 1 80 0" fill="none" stroke="currentColor" className={tone} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${len * pct} ${len}`} />
        <text x="50" y="48" textAnchor="middle" className="fill-[color:var(--ds-content-primary)] text-[16px] font-semibold">{Math.round(pct * 100)}%</text>
      </svg>
      {label ? <span className="text-body-sm text-content-secondary">{label}</span> : null}
    </div>
  );
}
