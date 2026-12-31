"use client";
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "../lib/utils";

export type PopoverAction = { label: string; onClick?: () => void };

/** Anchored panel for quick forms and filters (date ranges, save views). */
export function Popover({
  trigger,
  title,
  children,
  actions,
  side = "bottom",
  className,
}: {
  trigger: React.ReactNode;
  title?: React.ReactNode;
  children?: React.ReactNode;
  actions?: PopoverAction[];
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}) {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={(React.isValidElement(trigger) ? trigger : <button type="button">{trigger}</button>) as React.ReactElement<Record<string, unknown>>} />
      <BasePopover.Portal>
        <BasePopover.Positioner side={side} sideOffset={8}>
          <BasePopover.Popup data-motion="popup" className={cn("z-50 w-72 rounded-lg bg-surface-card p-4 shadow-popover outline-none", className)}>
            {title ? <BasePopover.Title className="text-heading-md text-content-primary">{title}</BasePopover.Title> : null}
            <div className="mt-2 text-body-md text-content-secondary">{children}</div>
            {actions?.length ? (
              <div className="mt-4 flex justify-end gap-2">
                {actions.map((a) => (
                  <button key={a.label} type="button" onClick={a.onClick} className="h-8 cursor-pointer rounded-pill bg-accent px-3.5 text-button-md text-content-on-accent hover:bg-accent-hover">
                    {a.label}
                  </button>
                ))}
              </div>
            ) : null}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
