import * as React from "react";
import { cn } from "../lib/utils";

/** The Shopify bag glyph used in the admin sidebar. Decorative; pass a label when it is the only cue. */
export function PolarisIcon({ size = 24, label, className }: { size?: number; label?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("shrink-0", className)}
    >
      <path fill="var(--ds-brand-green)" d="M14.6 3.2c-.9-.1-1.6.5-1.6.5s-1.5-.6-2.9-.2C7.4 4 5 7.3 4.3 11.4c-.4 2.4.2 4.4 1.8 5.4 1.4.9 3 .4 3 .4l1.8 4.3c.2.5.9.4 1-.1l4.3-15.6c.2-.8-.3-2.3-1.6-2.6Z" />
      <path fill="var(--ds-content-on-accent)" d="M11.7 8.4c.2.4.3 1 .2 1.6-.1.9-.6 1.4-1.2 1.5-.4.1-.7-.1-.9-.4l.2 2.7c.4.1.9 0 1.3-.3 1-.7 1.5-2.1 1.5-3.4-.1-.7-.4-1.3-.8-1.7-.1-.1-.2-.1-.3 0Z" />
    </svg>
  );
}
