"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type RadioOption = { value: string; label: React.ReactNode; description?: string; disabled?: boolean };

/** Radio group for mutually exclusive settings (order processing, archive behaviour). */
export function RadioGroup({
  name,
  legend,
  options,
  value,
  defaultValue,
  onValueChange,
  className,
}: {
  name: string;
  legend?: React.ReactNode;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const current = value ?? inner;
  return (
    <fieldset className={cn("flex flex-col gap-3", className)}>
      {legend ? <legend className="mb-1 text-label-md text-content-secondary">{legend}</legend> : null}
      {options.map((o) => (
        <label key={o.value} className={cn("flex cursor-pointer items-start gap-2", o.disabled && "cursor-not-allowed")}>
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={current === o.value}
            disabled={o.disabled}
            onChange={() => {
              setInner(o.value);
              onValueChange?.(o.value);
            }}
            className="mt-1 size-4 cursor-pointer appearance-none rounded-full border border-border-control bg-surface-card checked:border-[5px] checked:border-accent focus-visible:shadow-input-focus disabled:cursor-not-allowed disabled:bg-fill"
          />
          <span className="flex flex-col">
            <span className={cn("text-body-md text-content-primary", o.disabled && "text-content-disabled")}>{o.label}</span>
            {o.description ? <span className="text-body-sm text-content-tertiary">{o.description}</span> : null}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
