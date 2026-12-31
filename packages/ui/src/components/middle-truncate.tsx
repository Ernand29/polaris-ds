import * as React from "react";
import { cn } from "../lib/utils";

/** Keeps both ends of long identifiers (order GID, file path) and elides the middle. */
export function MiddleTruncate({ text, max = 28, className }: { text: string; max?: number; className?: string }) {
  const shown = text.length <= max ? text : `${text.slice(0, Math.ceil((max - 1) / 2))}…${text.slice(-Math.floor((max - 1) / 2))}`;
  return (
    <span title={text} className={cn("font-mono text-mono-md text-content-primary", className)}>
      {shown}
    </span>
  );
}
