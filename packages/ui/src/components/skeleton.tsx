import * as React from "react";
import { cn } from "../lib/utils";

/** Placeholder while content loads. Match the final block's size to avoid layout shift. */
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-motion="shimmer" aria-hidden className={cn("rounded-sm bg-fill [background-image:linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)] [background-size:200%_100%]", className)} {...props} />;
}
