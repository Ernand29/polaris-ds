"use client";
import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

/** Edge-anchored panel for compact tasks and mobile filters. Use Drawer for full editing sidebars. */
export function Sheet({
  open,
  onOpenChange,
  title,
  children,
  side = "right",
  footer,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  children?: React.ReactNode;
  side?: "right" | "left";
  footer?: React.ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop data-motion="backdrop" className="fixed inset-0 z-50 bg-backdrop" />
        <Dialog.Popup
          data-motion="drawer"
          className={cn(
            "fixed inset-y-0 z-50 flex w-full max-w-sm flex-col bg-surface-card shadow-dialog outline-none",
            side === "right" ? "right-0 rounded-l-dialog" : "left-0 rounded-r-dialog",
          )}
        >
          <div className="flex items-center justify-between gap-4 border-b border-border-secondary px-5 py-4">
            <Dialog.Title className="text-heading-lg text-content-primary">{title}</Dialog.Title>
            <Dialog.Close aria-label="Close" className="grid size-7 cursor-pointer place-items-center rounded-full text-icon-secondary hover:bg-surface-hover">
              <X className="size-4" />
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-auto p-5 text-body-md text-content-primary">{children}</div>
          {footer ? <div className="flex items-center justify-end gap-2 border-t border-border-secondary px-5 py-4">{footer}</div> : null}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
