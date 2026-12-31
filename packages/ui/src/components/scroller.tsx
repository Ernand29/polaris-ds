import * as React from "react";
import { cn } from "../lib/utils";

/** Scroll region with a raised edge and shadow, used around long panels and tables. */
export function Scroller({ children, className, maxHeight = 240 }: { children: React.ReactNode; className?: string; maxHeight?: number }) {
  return (
    <div style={{ maxHeight }} className={cn("overflow-auto rounded-md border border-border-secondary bg-surface-card", className)}>
      {children}
    </div>
  );
}
