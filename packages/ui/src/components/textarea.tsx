"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { Field, fieldFrame, useIdOr } from "./internal/ui";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: React.ReactNode;
  help?: string;
  error?: string;
  /** Grows with content when true (default). */
  autoGrow?: boolean;
};

/** Multi-line text entry that grows with its content, used for product descriptions and notes. */
export function Textarea({ label, help, error, autoGrow = true, className, id: idProp, rows = 3, ...props }: TextareaProps) {
  const id = useIdOr(idProp);
  return (
    <Field id={id} label={label} help={help} error={error} className={className}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        data-invalid={error ? "" : undefined}
        className={cn(fieldFrame, "min-h-20 px-3 py-1.5 text-body-md placeholder:text-content-disabled", autoGrow ? "field-sizing-content" : "resize-y", className)}
        {...props}
      />
    </Field>
  );
}
