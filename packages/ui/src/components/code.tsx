import * as React from "react";
import { cn } from "../lib/utils";

/** Inline code token (API scopes, handles, metafield keys). */
export function Code({ children, className }: { children: React.ReactNode; className?: string }) {
  return <code className={cn("rounded-xs bg-fill px-1.5 py-0.5 font-mono text-mono-sm text-content-primary", className)}>{children}</code>;
}
