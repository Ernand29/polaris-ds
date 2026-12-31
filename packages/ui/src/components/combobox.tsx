"use client";
import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "../lib/utils";
import { Field, fieldFrame, useIdOr } from "./internal/ui";

export type ComboboxOption = { value: string; label: string; hint?: string };

/** Editable single select with type-to-filter: vendors, product types, collections. */
export function Combobox({
  label,
  help,
  error,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option",
  className,
}: {
  label?: React.ReactNode;
  help?: string;
  error?: string;
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const id = useIdOr();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [inner, setInner] = React.useState(defaultValue ?? "");
  const current = value ?? inner;
  const selected = options.find((o) => o.value === current);
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));
  return (
    <Field id={id} label={label} help={help} error={error} className={className}>
      <div className="relative">
        <div className={cn(fieldFrame, "flex h-control-md items-center px-3 pr-8")}>
          <input
            id={id}
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-listbox`}
            value={open ? query : selected?.label ?? ""}
            placeholder={placeholder}
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 120)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            className="h-full w-full bg-transparent text-body-md outline-none placeholder:text-content-tertiary"
          />
          <ChevronsUpDown aria-hidden className="pointer-events-none absolute right-3 size-3.5 text-icon-secondary" />
        </div>
        {open ? (
          <ul id={`${id}-listbox`} role="listbox" data-motion="popup" className="absolute z-30 mt-1.5 max-h-60 w-full overflow-auto rounded-lg bg-surface-card p-1 shadow-popover">
            {filtered.length === 0 ? (
              <li className="px-2.5 py-2 text-body-sm text-content-tertiary">No results</li>
            ) : (
              filtered.map((o) => (
                <li key={o.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={o.value === current}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setInner(o.value);
                      onValueChange?.(o.value);
                      setQuery("");
                      setOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-left text-body-md text-content-primary hover:bg-surface-hover"
                  >
                    <span className="truncate">{o.label}</span>
                    {o.value === current ? <Check className="size-3.5 shrink-0" /> : null}
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>
    </Field>
  );
}
