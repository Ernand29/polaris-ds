"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { Field, fieldFrame, useIdOr } from "./internal/ui";

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: React.ReactNode;
  help?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  inputSize?: "sm" | "md" | "lg";
};

/** Single-line text field with Polaris bevel ring, optional prefix/suffix and help/error text. */
export function Input({ label, help, error, prefix, suffix, inputSize = "md", className, id: idProp, ...props }: InputProps) {
  const id = useIdOr(idProp);
  const height = inputSize === "sm" ? "h-control-sm" : inputSize === "lg" ? "h-control-lg" : "h-control-md";
  return (
    <Field id={id} label={label} help={help} error={error} className={className}>
      <div className={cn("relative flex items-center", height)}>
        {prefix ? <span className="pointer-events-none absolute left-3 text-body-md text-content-secondary">{prefix}</span> : null}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          data-invalid={error ? "" : undefined}
          className={cn(fieldFrame, height, "px-3 text-body-md placeholder:text-content-disabled", prefix && "pl-9", suffix && "pr-9")}
          {...props}
        />
        {suffix ? <span className="pointer-events-none absolute right-3 text-body-md text-content-secondary">{suffix}</span> : null}
      </div>
    </Field>
  );
}
