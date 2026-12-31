import * as React from "react";
import { cn } from "../lib/utils";

/** Groups related fields under a legend, optionally with a description. */
export function Fieldset({
  legend,
  description,
  className,
  children,
  ...props
}: React.FieldsetHTMLAttributes<HTMLFieldSetElement> & { legend: React.ReactNode; description?: React.ReactNode }) {
  return (
    <fieldset className={cn("flex min-w-0 flex-col gap-3", className)} {...props}>
      <legend className="flex flex-col gap-1">
        <span className="text-heading-lg text-content-primary">{legend}</span>
        {description ? <span className="text-body-md text-content-secondary">{description}</span> : null}
      </legend>
      {children}
    </fieldset>
  );
}
