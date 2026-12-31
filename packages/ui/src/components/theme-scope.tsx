import * as React from "react";
import { cn } from "../lib/utils";

/** Forces light or dark tokens for a subtree (preview panes, embedded screens). */
export function ThemeScope({
  mode = "light",
  className,
  children,
}: {
  mode?: "light" | "dark";
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn(mode === "dark" ? "dark" : "light", "bg-surface-page text-content-primary", className)}>{children}</div>;
}
