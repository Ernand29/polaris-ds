"use client";
import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

/** Expandable section with a header button (product organization, metafields). */
export function Collapse({
  title,
  defaultOpen = false,
  open,
  onOpenChange,
  children,
  className,
}: {
  title: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
  children?: React.ReactNode;
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultOpen);
  const on = open ?? inner;
  return (
    <div className={cn("flex flex-col", className)}>
      <button
        type="button"
        aria-expanded={on}
        onClick={() => {
          setInner(!on);
          onOpenChange?.(!on);
        }}
        className="flex h-9 cursor-pointer items-center gap-2 rounded-sm text-left text-label-md text-content-primary outline-none hover:bg-surface-hover focus-visible:shadow-item-focus"
      >
        <ChevronDown aria-hidden className={cn("size-3.5 text-icon-secondary transition-transform [transition-duration:var(--motion-fast)]", !on && "-rotate-90")} />
        {title}
      </button>
      {on ? <div className="pl-5 pt-1 text-body-md text-content-secondary">{children}</div> : null}
    </div>
  );
}
