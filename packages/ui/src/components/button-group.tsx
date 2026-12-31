import * as React from "react";
import { cn } from "../lib/utils";

/** Joins related actions or segmented toggles in one pill with hairline dividers. */
export function ButtonGroup({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="group" className={cn("inline-flex items-center rounded-pill bg-fill p-1", className)} {...props}>
      {children}
    </div>
  );
}

export function ButtonGroupItem({
  active,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      data-motion="press"
      className={cn(
        "inline-flex h-control-sm cursor-pointer items-center gap-1.5 rounded-pill px-3 text-button-sm outline-none transition-colors focus-visible:shadow-input-focus",
        active ? "bg-surface-card text-content-primary shadow-100" : "text-content-secondary hover:text-content-primary",
        className,
      )}
      {...props}
    />
  );
}
