import * as React from "react";
import { cn } from "../lib/utils";
import { CopyButton } from "./copy-button";

/** Multi-line code sample with a language label and copy action. */
export function CodeBlock({ code, language = "graphql", className }: { code: string; language?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-md border border-border-secondary bg-surface-subtle", className)}>
      <div className="flex items-center justify-between border-b border-border-secondary px-3 py-1.5">
        <span className="font-mono text-mono-sm text-content-tertiary">{language}</span>
        <CopyButton value={code} variant="tertiary" size="sm" />
      </div>
      <pre className="overflow-auto p-3 font-mono text-mono-sm leading-[1.6] text-content-primary"><code>{code}</code></pre>
    </div>
  );
}
