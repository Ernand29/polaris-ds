import * as React from "react";
import { cn } from "../lib/utils";
import { CopyButton } from "./copy-button";

/** One-line command or token with a copy button (CLI installs, API keys). */
export function Snippet({ value, prompt = "$", className }: { value: string; prompt?: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 rounded-md bg-surface-inverse px-3 py-2 font-mono text-mono-md text-content-inverse", className)}>
      <span className="select-none text-content-inverse-secondary">{prompt}</span>
      <span className="min-w-0 flex-1 truncate">{value}</span>
      <CopyButton value={value} variant="tertiary" size="sm" className="text-content-inverse hover:bg-white/10" />
    </div>
  );
}
