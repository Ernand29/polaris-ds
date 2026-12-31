import * as React from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "../lib/utils";

/** Validation message under a field. Tie it to the control with aria-describedby. */
export function ErrorMessage({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p role="alert" className={cn("flex items-center gap-1 text-body-sm text-content-critical-secondary", className)} {...props}>
      <CircleAlert aria-hidden className="size-3.5 shrink-0" />
      {children}
    </p>
  );
}
