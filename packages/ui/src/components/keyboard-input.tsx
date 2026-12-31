import * as React from "react";
import { cn } from "../lib/utils";

/** A keyboard key or shortcut chip (Kbd): "⌘K", "Enter". */
export function KeyboardInput({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-xs border border-border bg-surface-card px-1 text-mono-sm text-content-secondary shadow-[0_1px_0_0_rgba(0,0,0,0.06)]", className)}>
      {children}
    </kbd>
  );
}
