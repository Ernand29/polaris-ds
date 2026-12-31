import * as React from "react";
import { cn } from "../lib/utils";

/** Icon or avatar + title + subtitle + optional trailing action (settings rows, cards). */
export function Entity({
  icon,
  title,
  subtitle,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {icon ? <span className="text-icon-secondary">{icon}</span> : null}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-label-md font-semibold text-content-primary">{title}</span>
        {subtitle ? <span className="truncate text-body-md text-content-secondary">{subtitle}</span> : null}
      </div>
      {action}
    </div>
  );
}
