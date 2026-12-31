"use client";
import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../lib/utils";
import { buttonVariants, type ButtonVariantProps } from "../lib/button-variants";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariantProps & {
    loading?: boolean;
    iconBefore?: React.ReactNode;
    iconAfter?: React.ReactNode;
  };

/** Polaris Admin Button: pill actions with primary / secondary / tertiary / critical tones. */
export function Button({ variant, size, loading, iconBefore, iconAfter, className, children, disabled, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-motion="press"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading ? <Loader2 aria-hidden className="size-3.5 animate-spin" /> : iconBefore}
      {children}
      {iconAfter}
    </button>
  );
}

export { buttonVariants } from "../lib/button-variants";
