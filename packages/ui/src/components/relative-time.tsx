import * as React from "react";
import { cn } from "../lib/utils";

/** "3 minutes ago" with the absolute timestamp in title (orders, activity log). */
export function RelativeTime({ date, className }: { date: string | Date; className?: string }) {
  const d = typeof date === "string" ? new Date(date) : date;
  // eslint-disable-next-line react-hooks/purity -- relative labels need the current clock
  const diff = Date.now() - d.getTime();
  const mins = Math.round(diff / 60000);
  const label = Math.abs(mins) < 1 ? "just now" : mins < 60 ? `${mins} min ago` : mins < 1440 ? `${Math.round(mins / 60)} hr ago` : `${Math.round(mins / 1440)} days ago`;
  return (
    <time dateTime={d.toISOString()} title={d.toLocaleString()} className={cn("text-body-md text-content-secondary", className)}>
      {label}
    </time>
  );
}
