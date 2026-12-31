import * as React from "react";
import { cn } from "../lib/utils";
import { CopyButton } from "./copy-button";

/** Read-only value beside a copy button (store domain, API version). */
export function TextWithCopyButton({ value, label, className }: { value: string; label?: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex min-w-0 flex-col">
        {label ? <span className="text-body-sm text-content-tertiary">{label}</span> : null}
        <span className="truncate font-mono text-mono-md text-content-primary">{value}</span>
      </div>
      <CopyButton value={value} variant="tertiary" size="sm" />
    </div>
  );
}
