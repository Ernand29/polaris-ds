import * as React from "react";
import { cn } from "../../lib/utils";

/** Ring + surface shared by every text-like control. */
export const fieldFrame =
  "w-full rounded-sm bg-surface-card text-content-primary shadow-input outline-none transition-shadow [transition-duration:var(--motion-fast)] " +
  "focus:shadow-input-focus data-invalid:shadow-input-critical data-invalid:focus:shadow-input-critical-focus " +
  "disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-content-disabled disabled:shadow-none";

/** Label + control + help/error. Used by Input, Textarea, Select, SearchInput… */
export function Field({
  id,
  label,
  help,
  error,
  className,
  children,
}: {
  id?: string;
  label?: React.ReactNode;
  help?: React.ReactNode;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex w-full flex-col gap-1", className)}>
      {label ? (
        <label htmlFor={id} className="text-label-md text-content-secondary">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p id={id ? `${id}-error` : undefined} role="alert" className="text-body-sm text-content-critical-secondary">
          {error}
        </p>
      ) : help ? (
        <p className="text-body-sm text-content-tertiary">{help}</p>
      ) : null}
    </div>
  );
}

export function useIdOr(provided?: string) {
  const auto = React.useId();
  return provided ?? auto;
}
