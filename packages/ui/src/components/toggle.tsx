"use client";
import * as React from "react";
import { cn } from "../lib/utils";

/** Press-on button for toolbar formatting (Bold, Italic, view mode). */
export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  className,
  children,
  ...props
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (v: boolean) => void;
}) {
  const [inner, setInner] = React.useState(defaultPressed);
  const on = pressed ?? inner;
  return (
    <button
      type="button"
      aria-pressed={on}
      data-motion="press"
      onClick={() => {
        setInner(!on);
        onPressedChange?.(!on);
      }}
      className={cn(
        "inline-flex size-7 cursor-pointer items-center justify-center rounded-sm text-icon outline-none transition-colors focus-visible:shadow-input-focus",
        on ? "bg-surface-active text-content-primary" : "hover:bg-surface-hover",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
