"use client";
import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

/** Tag picker: selected values as removable chips plus an add menu (collections, tags). */
export function MultiSelect({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Add",
  className,
}: {
  label?: React.ReactNode;
  options: string[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (v: string[]) => void;
  placeholder?: string;
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? []);
  const current = value ?? inner;
  const [open, setOpen] = React.useState(false);
  const set = (next: string[]) => {
    setInner(next);
    onValueChange?.(next);
  };
  const remaining = options.filter((o) => !current.includes(o));
  return (
    <div className={cn("relative flex flex-col gap-1", className)}>
      {label ? <span className="text-label-md text-content-secondary">{label}</span> : null}
      <div className="flex min-h-control-md flex-wrap items-center gap-1.5 rounded-sm bg-surface-card px-2 py-1.5 shadow-input">
        {current.map((v) => (
          <span key={v} className="inline-flex h-6 items-center gap-1 rounded-md bg-fill px-2 text-body-sm text-content-primary">
            {v}
            <button type="button" aria-label={`Remove ${v}`} onClick={() => set(current.filter((x) => x !== v))} className="cursor-pointer text-icon-secondary hover:text-content-primary">
              <X className="size-3" />
            </button>
          </span>
        ))}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex h-6 cursor-pointer items-center rounded-md px-2 text-body-sm text-content-secondary hover:bg-surface-hover"
        >
          + {placeholder}
        </button>
      </div>
      {open && remaining.length > 0 ? (
        <div data-motion="popup" className="absolute left-0 top-full z-30 mt-1 max-h-52 w-full overflow-auto rounded-lg bg-surface-card p-1 shadow-popover">
          {remaining.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => {
                set([...current, o]);
                setOpen(false);
              }}
              className="flex w-full items-center rounded-sm px-2.5 py-1.5 text-left text-body-md hover:bg-surface-hover"
            >
              {o}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
