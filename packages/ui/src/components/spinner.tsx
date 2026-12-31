import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

/** Indeterminate progress indicator. Pair with text or an aria-label for async work. */
export function Spinner({ size = 16, label = "Loading", className }: { size?: number; label?: string; className?: string }) {
  return <Loader2 role="status" aria-label={label} size={size} className={cn("animate-spin text-content-tertiary", className)} />;
}
