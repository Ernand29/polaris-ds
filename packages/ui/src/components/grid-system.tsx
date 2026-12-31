import * as React from "react";
import { cn } from "../lib/utils";

/** Layout-only responsive grid (2–4 columns) for settings pages and dashboard cards. */
export function GridSystem({
  columns = 3,
  gap = "md",
  children,
  className,
}: {
  columns?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}) {
  const cols = { 1: "grid-cols-1", 2: "grid-cols-1 md:grid-cols-2", 3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3", 4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" }[columns];
  const g = { sm: "gap-2", md: "gap-3", lg: "gap-4" }[gap];
  return <div className={cn("grid", cols, g, className)}>{children}</div>;
}
