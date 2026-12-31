"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

/** Month grid for date selection (discount start/end, payout date). */
export function Calendar({
  month = "December 2026",
  selected,
  onSelect,
  className,
}: {
  month?: string;
  selected?: string;
  onSelect?: (iso: string) => void;
  className?: string;
}) {
  const [current, setCurrent] = React.useState(selected ?? "");
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const cells = Array.from({ length: 35 }, (_, i) => i - 1);
  return (
    <div className={cn("w-fit rounded-lg border border-border-secondary bg-surface-card p-3 shadow-100", className)}>
      <div className="mb-2 flex items-center justify-between gap-6">
        <button type="button" aria-label="Previous month" className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-surface-hover">
          <ChevronLeft className="size-4 text-icon-secondary" />
        </button>
        <span className="text-label-md text-content-primary">{month}</span>
        <button type="button" aria-label="Next month" className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-surface-hover">
          <ChevronRight className="size-4 text-icon-secondary" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {days.map((d, i) => (
          <span key={i} className="py-1 text-body-sm text-content-tertiary">{d}</span>
        ))}
        {cells.map((n, i) => {
          const day = n + 2;
          const valid = day >= 1 && day <= 31;
          const iso = valid ? `2026-12-${String(day).padStart(2, "0")}` : "";
          const active = iso === current;
          return (
            <button
              key={i}
              type="button"
              disabled={!valid}
              onClick={() => {
                setCurrent(iso);
                onSelect?.(iso);
              }}
              className={cn(
                "grid size-8 cursor-pointer place-items-center rounded-full text-body-md transition-colors",
                active ? "bg-accent text-content-on-accent" : "text-content-primary hover:bg-surface-hover disabled:cursor-default disabled:text-content-disabled disabled:hover:bg-transparent",
              )}
            >
              {valid ? day : ""}
            </button>
          );
        })}
      </div>
    </div>
  );
}
