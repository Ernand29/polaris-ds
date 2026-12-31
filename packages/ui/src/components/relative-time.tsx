"use client";
import * as React from "react";
import { cn } from "../lib/utils";

let minuteTick = Math.floor(Date.now() / 60000) * 60000;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (listeners.size === 1) {
    timer = setInterval(() => {
      minuteTick = Math.floor(Date.now() / 60000) * 60000;
      listeners.forEach((l) => l());
    }, 30000);
  }
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}
const getSnapshot = () => minuteTick;
const getServerSnapshot = () => 0;

function toMs(v: string | number | Date) {
  return typeof v === "number" ? v : new Date(v).getTime();
}

/**
 * "5 min ago" with the absolute timestamp in title. Pure and hydration-safe: the server (and
 * first client render) shows a deterministic UTC timestamp, then the relative label replaces it
 * after mount. Pass `now` for a deterministic label (tests, demos, server-rendered summaries).
 */
export function RelativeTime({ date, now, className }: { date: string | number | Date; now?: string | number | Date; className?: string }) {
  const tick = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const d = typeof date === "number" ? new Date(date) : typeof date === "string" ? new Date(date) : date;
  const iso = d.toISOString();
  const ref = now !== undefined ? toMs(now) : tick;
  const cls = cn("text-body-md text-content-secondary", className);
  if (!ref) {
    return (
      <time dateTime={iso} title={iso} className={cls}>
        {iso.slice(0, 16).replace("T", " ")} UTC
      </time>
    );
  }
  const mins = Math.round((ref - d.getTime()) / 60000);
  const label =
    Math.abs(mins) < 1
      ? "just now"
      : mins < 60
        ? `${mins} min ago`
        : mins < 1440
          ? `${Math.round(mins / 60)} hr ago`
          : `${Math.round(mins / 1440)} days ago`;
  return (
    <time dateTime={iso} title={iso} className={cls}>
      {label}
    </time>
  );
}
