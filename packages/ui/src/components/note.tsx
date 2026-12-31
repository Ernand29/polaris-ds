"use client";
import * as React from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * Tones follow Polaris Banner exactly (Shopify admin CSS):
 * info → bg-surface-info / text-info, success → bg-surface-success / text-success,
 * warning → bg-surface-caution / text-caution, critical → bg-surface-critical / text-critical.
 */
export type NoteTone = "info" | "success" | "warning" | "critical";

const tones: Record<NoteTone, { box: string; icon: React.ComponentType<{ className?: string }> }> = {
  info: { box: "bg-surface-info text-content-info", icon: Info },
  success: { box: "bg-surface-success text-content-success", icon: CircleCheck },
  warning: { box: "bg-surface-caution text-content-caution", icon: TriangleAlert },
  critical: { box: "bg-surface-critical text-content-critical", icon: CircleAlert },
};

const sizes = {
  small: "gap-2 rounded-lg px-3 py-2 text-body-md",
  md: "gap-2.5 rounded-xl p-4 text-body-md",
  large: "gap-3 rounded-xl p-4 text-body-lg",
} as const;

export type NoteProps = {
  children?: React.ReactNode;
  /** Polaris Banner tone. `warning` uses the caution surface, as in the admin. */
  tone?: NoteTone;
  size?: keyof typeof sizes;
  /** Bold lead-in before the message ("Published:"). */
  label?: React.ReactNode;
  /** Replaces the default tone icon. */
  icon?: React.ReactNode;
  /** Trailing action, usually a small secondary Button. */
  action?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
};

/** Compact inline status note on the real Polaris Banner tones (no title, one line of copy). */
export function Note({ children, tone = "info", size = "md", label, icon, action, onDismiss, className }: NoteProps) {
  const t = tones[tone];
  const Icon = t.icon;
  return (
    <div role="status" className={cn("flex w-full items-center", t.box, sizes[size], className)}>
      <span className="grid size-4 shrink-0 place-items-center">{icon ?? <Icon aria-hidden className="size-full" />}</span>
      <div className="min-w-0 flex-1 leading-[1.5]">
        {label ? <span className="font-semibold">{label} </span> : null}
        {children}
      </div>
      {action ? <span className="shrink-0 pl-2">{action}</span> : null}
      {onDismiss ? (
        <button type="button" aria-label="Dismiss" onClick={onDismiss} className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-black/5">
          <X className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
