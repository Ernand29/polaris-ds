import * as React from "react";
import { Info } from "lucide-react";
import { cn } from "../lib/utils";

/** Compact inline explanation attached to a field or metric; quieter than Banner. */
export function Note({ children, icon, className }: { children: React.ReactNode; icon?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-start gap-2 rounded-md bg-surface-subtle px-3 py-2 text-body-md text-content-secondary", className)}>
      <span className="mt-0.5 shrink-0 text-icon-secondary">{icon ?? <Info aria-hidden className="size-3.5" />}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
