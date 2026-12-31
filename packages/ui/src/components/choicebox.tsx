"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type ChoiceOption = { value: string; title: React.ReactNode; description?: React.ReactNode };

/** Radio cards for sales-channel or fulfillment choices, with a full-card click target. */
export function Choicebox({
  name,
  value,
  defaultValue,
  onValueChange,
  options,
  className,
}: {
  name: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  options: ChoiceOption[];
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const current = value ?? inner;
  return (
    <div role="radiogroup" className={cn("grid gap-2 sm:grid-cols-2", className)}>
      {options.map((o) => {
        const active = current === o.value;
        return (
          <label
            key={o.value}
            className={cn(
              "flex cursor-pointer items-center gap-2.5 rounded-md border bg-surface-card px-3.5 py-3 transition-colors",
              active ? "border-accent shadow-[inset_0_0_0_1px_var(--ds-accent)]" : "border-border hover:bg-surface-hover",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={active}
              onChange={() => {
                setInner(o.value);
                onValueChange?.(o.value);
              }}
              className="size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-border-control bg-surface-card checked:border-[5px] checked:border-accent focus-visible:shadow-input-focus"
            />
            <span className="flex min-w-0 flex-col">
              <span className="text-label-md font-semibold text-content-primary">{o.title}</span>
              {o.description ? <span className="text-body-sm text-content-secondary">{o.description}</span> : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}
