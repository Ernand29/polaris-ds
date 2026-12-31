"use client";
import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import { buttonVariants } from "./button";

export type SplitAction = { label: string; onSelect?: () => void };

/** A primary action paired with a menu of related actions (Save + more save options). */
export function SplitButton({
  label,
  onAction,
  actions = [],
  variant = "primary",
  className,
}: {
  label: string;
  onAction?: () => void;
  actions?: SplitAction[];
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <button type="button" data-motion="press" onClick={onAction} className={cn(buttonVariants({ variant }), "rounded-r-none pr-3")}>
        {label}
      </button>
      <span aria-hidden className={cn("h-control-md w-px self-center", variant === "primary" ? "bg-white/20" : "bg-border")} />
      <button
        type="button"
        aria-label="More actions"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(buttonVariants({ variant }), "rounded-l-none px-2")}
      >
        <ChevronDown className="size-3.5" />
      </button>
      {open ? (
        <div data-motion="popup" className="absolute right-0 top-[calc(100%+6px)] z-30 min-w-44 rounded-lg bg-surface-card p-1 shadow-popover">
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={() => {
                setOpen(false);
                a.onSelect?.();
              }}
              className="flex w-full items-center rounded-sm px-2.5 py-1.5 text-left text-body-md text-content-primary outline-none hover:bg-surface-hover focus-visible:shadow-item-focus"
            >
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
