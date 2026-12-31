import * as React from "react";
import { cn } from "../lib/utils";

/** Linear progress with an optional percent label (trial usage, import progress). */
export function Progress({
  value,
  max = 100,
  showLabel,
  label,
  className,
}: {
  value: number;
  max?: number;
  showLabel?: boolean;
  label?: string;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn("flex w-full items-center gap-2.5", className)}>
      <div role="progressbar" aria-label={label ?? "Progress"} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="h-1.5 w-full overflow-hidden rounded-full bg-fill">
        <div className="h-full rounded-full bg-accent transition-[width] [transition-duration:var(--motion-slow)]" style={{ width: `${pct}%` }} />
      </div>
      {showLabel ? <span className="shrink-0 text-body-sm text-content-tertiary">{Math.round(pct)}%</span> : null}
    </div>
  );
}
