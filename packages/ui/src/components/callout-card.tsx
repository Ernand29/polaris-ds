import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

/** Promotional onboarding card with illustration slot and one call to action (Polaris CalloutCard). */
export function CalloutCard({
  title,
  children,
  action,
  illustration,
  className,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
  action?: { label: string; onClick?: () => void };
  illustration?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4 rounded-lg bg-surface-card p-5 shadow-container sm:flex-row sm:items-center", className)}>
      {illustration ? <div className="h-28 w-full shrink-0 overflow-hidden rounded-md bg-surface-subtle sm:w-44">{illustration}</div> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="text-heading-lg text-content-primary">{title}</span>
        {children ? <div className="text-body-md text-content-secondary">{children}</div> : null}
        {action ? (
          <div className="mt-2">
            <Button variant="primary" size="md" onClick={action.onClick}>{action.label}</Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
