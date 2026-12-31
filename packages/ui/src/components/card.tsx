import * as React from "react";
import { cn } from "../lib/utils";

/** The admin container: white surface, 16px radius, shadow-container; use radius="xl" for form cards. */
export function Card({
  title,
  subtitle,
  actions,
  children,
  radius = "lg",
  className,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  radius?: "lg" | "xl";
  className?: string;
}) {
  return (
    <section className={cn("bg-surface-card shadow-container", radius === "xl" ? "rounded-xl" : "rounded-lg", className)}>
      {title || actions ? (
        <header className="flex items-start justify-between gap-4 px-4 pb-2 pt-3">
          <div className="flex min-w-0 flex-col">
            {title ? <h3 className="text-label-md font-semibold text-content-primary">{title}</h3> : null}
            {subtitle ? <p className="text-body-md text-content-secondary">{subtitle}</p> : null}
          </div>
          {actions}
        </header>
      ) : null}
      {children}
    </section>
  );
}
