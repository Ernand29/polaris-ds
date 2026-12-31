"use client";
import * as React from "react";
import { cn } from "../lib/utils";

/** Range slider for single numeric settings (padding, radius, rate). */
export function Slider({
  label,
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  className,
}: {
  label?: React.ReactNode;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (v: number) => void;
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  return (
    <label className={cn("flex w-full max-w-72 flex-col gap-2", className)}>
      {label ? (
        <span className="flex items-center justify-between text-label-md text-content-secondary">
          <span>{label}</span>
          <span className="text-content-primary">{current}</span>
        </span>
      ) : null}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(e) => {
          const v = Number(e.target.value);
          setInner(v);
          onValueChange?.(v);
        }}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-fill accent-[color:var(--ds-accent)]"
      />
    </label>
  );
}
