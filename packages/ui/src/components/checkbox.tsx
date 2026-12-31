"use client";
import * as React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "../lib/utils";

export type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
  label?: React.ReactNode;
  help?: string;
  indeterminate?: boolean;
};

/** Native checkbox rendered as a 16px rounded square: dark fill when checked, dash when indeterminate. */
export function Checkbox({ label, help, indeterminate, disabled, className, ...props }: CheckboxProps) {
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = Boolean(indeterminate);
  }, [indeterminate]);
  return (
    <label className={cn("inline-flex cursor-pointer items-start gap-2", disabled && "cursor-not-allowed", className)}>
      <span className="relative mt-0.5 inline-flex size-4 shrink-0 items-center justify-center">
        <input
          ref={ref}
          type="checkbox"
          disabled={disabled}
          className="peer size-4 cursor-pointer appearance-none rounded-xs border border-border-control bg-surface-card checked:border-transparent checked:bg-accent indeterminate:border-transparent indeterminate:bg-accent focus-visible:shadow-input-focus disabled:cursor-not-allowed disabled:bg-fill disabled:opacity-60"
          {...props}
        />
        <Check aria-hidden className="pointer-events-none absolute hidden size-3 text-content-on-accent peer-checked:block" strokeWidth={3} />
        <Minus aria-hidden className="pointer-events-none absolute hidden size-3 text-content-on-accent peer-indeterminate:block" strokeWidth={3} />
      </span>
      {label || help ? (
        <span className="flex flex-col">
          {label ? <span className={cn("text-body-md text-content-primary", disabled && "text-content-disabled")}>{label}</span> : null}
          {help ? <span className="text-body-sm text-content-tertiary">{help}</span> : null}
        </span>
      ) : null}
    </label>
  );
}
