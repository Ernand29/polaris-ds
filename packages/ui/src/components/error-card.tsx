import * as React from "react";
import { OctagonAlert } from "lucide-react";
import { Button } from "./button";
import { cn } from "../lib/utils";

/** Card-sized failure state with a recovery action (failed payout, unavailable app). */
export function ErrorCard({
  title,
  children,
  action = "Try again",
  onAction,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  action?: string;
  onAction?: () => void;
  className?: string;
}) {
  return (
    <div role="alert" className={cn("flex flex-col items-start gap-2 rounded-lg border border-border-secondary bg-surface-card p-5 shadow-100", className)}>
      <span className="grid size-8 place-items-center rounded-full bg-fill-critical text-icon-critical">
        <OctagonAlert aria-hidden className="size-4" />
      </span>
      <span className="text-heading-lg text-content-primary">{title}</span>
      {children ? <p className="text-body-md text-content-secondary">{children}</p> : null}
      <Button variant="secondary" size="sm" onClick={onAction}>{action}</Button>
    </div>
  );
}
