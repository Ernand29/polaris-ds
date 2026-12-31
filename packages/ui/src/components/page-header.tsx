import * as React from "react";
import { cn } from "../lib/utils";

/** Admin page title row: optional leading icon, title, and right-aligned actions. */
export function PageHeader({
  icon,
  title,
  subtitle,
  actions,
  className,
}: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex min-h-12 items-center gap-2.5 px-1", className)}>
      {icon ? <span className="text-icon-secondary">{icon}</span> : null}
      <div className="flex min-w-0 flex-1 flex-col">
        <h1 className="truncate text-heading-lg text-content-primary">{title}</h1>
        {subtitle ? <p className="truncate text-body-sm text-content-secondary">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  );
}
