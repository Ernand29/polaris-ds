"use client";
import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import { Field, fieldFrame, useIdOr } from "./internal/ui";

export type SelectOption = { value: string; label: string };

/** Native single select styled as a Polaris control: 32px, bevel ring, chevron on the right. */
export function Select({
  label,
  help,
  error,
  options,
  placeholder,
  className,
  id: idProp,
  ...props
}: Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  label?: React.ReactNode;
  help?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}) {
  const id = useIdOr(idProp);
  return (
    <Field id={id} label={label} help={help} error={error} className={className}>
      <div className="relative flex h-control-md items-center">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          data-invalid={error ? "" : undefined}
          className={cn(fieldFrame, "h-control-md cursor-pointer appearance-none pl-3 pr-9 text-body-md")}
          {...props}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 size-3.5 text-icon-secondary" />
      </div>
    </Field>
  );
}
