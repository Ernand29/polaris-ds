import * as React from "react";
import { cn } from "../lib/utils";

/** Dark terminal output block for CLI steps and logs. */
export function Terminal({ lines, title = "Terminal", className }: { lines: { prompt?: string; text: string }[]; title?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-md bg-nav-surface text-nav-foreground-soft shadow-100", className)}>
      <div className="flex items-center gap-1.5 border-b border-nav-border px-3 py-2">
        <span className="size-2 rounded-full bg-status-critical" />
        <span className="size-2 rounded-full bg-status-warning" />
        <span className="size-2 rounded-full bg-status-success" />
        <span className="ml-2 font-mono text-mono-sm text-nav-foreground-quiet">{title}</span>
      </div>
      <pre className="overflow-auto p-3 font-mono text-mono-sm leading-[1.7]">
        {lines.map((l, i) => (
          <div key={i}>
            {l.prompt ? <span className="mr-1.5 text-status-lime">{l.prompt}</span> : null}
            {l.text}
          </div>
        ))}
      </pre>
    </div>
  );
}
