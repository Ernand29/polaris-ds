"use client";
import * as React from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "../lib/utils";

const tones = {
  info: { box: "bg-fill-info text-content-info", icon: Info },
  success: { box: "bg-fill-success text-content-success", icon: CircleCheck },
  warning: { box: "bg-fill-warning text-content-warning", icon: TriangleAlert },
  critical: { box: "bg-fill-critical text-content-critical", icon: CircleAlert },
} as const;

/** Full-width status message with tone icon and optional dismiss/action (trial, payouts, errors). */
export function Banner({
  tone = "info",
  title,
  children,
  action,
  onDismiss,
  className,
}: {
  tone?: keyof typeof tones;
  title?: React.ReactNode;
  children?: React.ReactNode;
  action?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
}) {
  const [open, setOpen] = React.useState(true);
  if (!open) return null;
  const { box, icon: Icon } = tones[tone];
  return (
    <div role="status" className={cn("flex items-start gap-2 rounded-md px-3.5 py-3", box, className)}>
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title ? <span className="text-label-md font-semibold">{title}</span> : null}
        {children ? <div className="text-body-md">{children}</div> : null}
      </div>
      {action}
      {onDismiss ? (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={() => {
            setOpen(false);
            onDismiss();
          }}
          className="grid size-6 cursor-pointer place-items-center rounded-full hover:bg-black/5"
        >
          <X className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
