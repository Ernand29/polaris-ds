import * as React from "react";
import { cn } from "../lib/utils";

/** Read-only, syntax-coloured JSON for metafields and webhook payloads. */
export function JsonView({ data, className }: { data: unknown; className?: string }) {
  const text = JSON.stringify(data, null, 2) ?? "null";
  return (
    <pre className={cn("overflow-auto rounded-md border border-border-secondary bg-surface-subtle p-3 font-mono text-mono-sm leading-[1.6] text-content-primary", className)}>
      {text.split("\n").map((line, i) => (
        <div key={i}>{line}</div>
      ))}
    </pre>
  );
}
