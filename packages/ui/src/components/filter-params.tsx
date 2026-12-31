"use client";
import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

export type ActiveFilter = { key: string; label: string };

/** Removable query chips shown above an index table, with a Clear all action. */
export function FilterParams({
  filters,
  onRemove,
  onClear,
  addLabel = "Add filter",
  onAdd,
  className,
}: {
  filters: ActiveFilter[];
  onRemove?: (key: string) => void;
  onClear?: () => void;
  addLabel?: string;
  onAdd?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {filters.map((f) => (
        <span key={f.key} className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-surface-card pl-2 pr-1 text-body-sm text-content-primary">
          {f.label}
          <button type="button" aria-label={`Remove filter ${f.label}`} onClick={() => onRemove?.(f.key)} className="grid size-5 cursor-pointer place-items-center rounded-full hover:bg-surface-hover">
            <X className="size-3 text-icon-secondary" />
          </button>
        </span>
      ))}
      {onAdd ? (
        <button type="button" onClick={onAdd} className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-dashed border-border px-2 text-body-sm text-content-secondary hover:bg-surface-hover">
          + {addLabel}
        </button>
      ) : null}
      {filters.length > 0 && onClear ? (
        <button type="button" onClick={onClear} className="ml-1 cursor-pointer text-body-sm text-content-link hover:underline">
          Clear all
        </button>
      ) : null}
    </div>
  );
}
