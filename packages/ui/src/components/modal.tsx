"use client";
import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

/** Centered dialog on a 71% scrim with shadow-dialog and 24px radius. */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "md",
  showClose = true,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  showClose?: boolean;
}) {
  const width = size === "sm" ? "max-w-sm" : size === "lg" ? "max-w-2xl" : "max-w-lg";
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop data-motion="backdrop" className="fixed inset-0 z-50 bg-backdrop" />
        <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-auto p-4">
          <Dialog.Popup data-motion="popup" className={cn("w-full rounded-dialog bg-surface-card p-5 shadow-dialog outline-none", width)}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <Dialog.Title className="text-heading-lg text-content-primary">{title}</Dialog.Title>
                {description ? <Dialog.Description className="text-body-md text-content-secondary">{description}</Dialog.Description> : null}
              </div>
              {showClose ? (
                <Dialog.Close aria-label="Close" className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-icon-secondary hover:bg-surface-hover">
                  <X className="size-4" />
                </Dialog.Close>
              ) : null}
            </div>
            {children ? <div className="mt-4 text-body-md text-content-primary">{children}</div> : null}
            {footer ? <div className="mt-5 flex items-center justify-end gap-2 border-t border-border-secondary pt-4">{footer}</div> : null}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
