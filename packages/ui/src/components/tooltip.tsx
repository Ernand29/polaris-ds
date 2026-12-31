"use client";
import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn } from "../lib/utils";

/** Short label on hover/focus. Never put essential instructions only in a tooltip. */
export function Tooltip({
  content,
  children,
  side = "top",
  className,
}: {
  content: React.ReactNode;
  children: React.ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} delay={200} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8}>
          <BaseTooltip.Popup data-motion="popup" className={cn("z-50 rounded-sm bg-surface-inverse px-2.5 py-1.5 text-body-sm font-medium text-content-inverse shadow-300 outline-none", className)}>
            {content}
            <BaseTooltip.Arrow className="fill-[color:var(--ds-surface-inverse)]" />
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
