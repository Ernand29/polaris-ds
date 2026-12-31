import * as React from "react";
import { cn } from "../lib/utils";

/** Form field label. Associate it with a control via htmlFor. */
export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("text-label-md text-content-secondary", className)} {...props} />;
}
