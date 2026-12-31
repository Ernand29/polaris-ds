"use client";
import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";
import { fieldFrame } from "./internal/ui";

/** Index-table / settings search field. Pill-shaped, with a clear affordance. */
export function SearchInput({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Search",
  label = "Search",
  shortcut,
  className,
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  shortcut?: string;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? "");
  const current = value ?? inner;
  const set = (v: string) => {
    setInner(v);
    onValueChange?.(v);
  };
  return (
    <div className={cn("relative flex h-control-md w-full max-w-72 items-center", className)}>
      <Search aria-hidden className="pointer-events-none absolute left-3 size-3.5 text-icon-secondary" />
      <input
        type="search"
        aria-label={label}
        value={current}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
        className={cn(fieldFrame, "h-control-md rounded-pill pl-9 pr-16 text-body-md placeholder:text-content-tertiary [&::-webkit-search-cancel-button]:hidden")}
        {...props}
      />
      {shortcut ? (
        <kbd className="pointer-events-none absolute right-3 rounded-xs px-1 text-mono-sm text-content-tertiary">{shortcut}</kbd>
      ) : null}
    </div>
  );
}
