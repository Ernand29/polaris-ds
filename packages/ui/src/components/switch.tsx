"use client";
import * as React from "react";
import { cn } from "../lib/utils";

/** On/off switch for settings that apply immediately. */
export function Switch({
  label,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  className,
}: {
  label?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (v: boolean) => void;
  disabled?: boolean;
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2", disabled && "cursor-not-allowed opacity-60", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        disabled={disabled}
        onClick={() => {
          setInner(!on);
          onCheckedChange?.(!on);
        }}
        className={cn("relative inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full p-0.5 outline-none transition-colors focus-visible:shadow-input-focus", on ? "justify-end bg-accent" : "justify-start bg-fill-active")}
      >
        <span data-motion="switch-thumb" className="size-3 rounded-full bg-surface-card shadow-[0_1px_2px_rgba(0,0,0,0.25)]" />
      </button>
      {label ? <span className="text-body-md text-content-primary">{label}</span> : null}
    </label>
  );
}
