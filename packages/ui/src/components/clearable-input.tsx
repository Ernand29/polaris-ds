"use client";
import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../lib/utils";
import { Field, fieldFrame, useIdOr } from "./internal/ui";

/** Input with an inline clear button; use for filters and tags. */
export function ClearableInput({
  label,
  defaultValue = "",
  value,
  onValueChange,
  placeholder,
  className,
}: {
  label?: React.ReactNode;
  defaultValue?: string;
  value?: string;
  onValueChange?: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const id = useIdOr();
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const set = (v: string) => {
    setInner(v);
    onValueChange?.(v);
  };
  return (
    <Field id={id} label={label} className={className}>
      <div className="relative flex h-control-md items-center">
        <input
          id={id}
          value={current}
          onChange={(e) => set(e.target.value)}
          placeholder={placeholder}
          className={cn(fieldFrame, "h-control-md px-3 pr-9 text-body-md placeholder:text-content-disabled")}
        />
        {current ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => set("")}
            className="absolute right-2 grid size-6 cursor-pointer place-items-center rounded-full text-icon-secondary hover:bg-surface-hover"
          >
            <X className="size-3.5" />
          </button>
        ) : null}
      </div>
    </Field>
  );
}
