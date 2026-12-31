import * as React from "react";
import { cn } from "../lib/utils";

/** Centered illustration + title + body + one action inside an index card (Orders, Products). */
export function EmptyState({
  illustration,
  title,
  children,
  action,
  secondaryAction,
  className,
}: {
  illustration?: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-12 text-center", className)}>
      {illustration ? <div className="mb-1 flex h-32 items-end justify-center">{illustration}</div> : null}
      <span className="text-heading-lg text-content-primary">{title}</span>
      {children ? <p className="max-w-md text-body-md text-content-secondary">{children}</p> : null}
      {action || secondaryAction ? <div className="mt-2 flex flex-wrap items-center justify-center gap-2">{action}{secondaryAction}</div> : null}
    </div>
  );
}
