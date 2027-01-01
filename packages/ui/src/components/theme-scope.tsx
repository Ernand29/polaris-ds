import * as React from "react";
import { cn } from "../lib/utils";

/** Re-asserts light tokens for an embedded subtree. Shopify Admin has a single light theme. */
export function ThemeScope({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("light bg-surface-page text-content-primary", className)}>{children}</div>;
}
