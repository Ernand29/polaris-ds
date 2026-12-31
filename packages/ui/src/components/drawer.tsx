"use client";
import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowLeft } from "lucide-react";

/** Right-hand editor panel with a back affordance (collection details, variant editor). */
export function Drawer({
  open,
  onOpenChange,
  title,
  subtitle,
  children,
  footer,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop data-motion="backdrop" className="fixed inset-0 z-50 bg-backdrop" />
        <Dialog.Popup data-motion="drawer" className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-surface-card shadow-dialog outline-none">
          <div className="flex items-start gap-2 border-b border-border-secondary px-4 py-3">
            <Dialog.Close aria-label="Back" className="mt-0.5 grid size-7 cursor-pointer place-items-center rounded-full border border-border bg-surface-card hover:bg-surface-hover">
              <ArrowLeft className="size-4 text-icon-secondary" />
            </Dialog.Close>
            <div className="flex min-w-0 flex-1 flex-col">
              <Dialog.Title className="truncate text-heading-lg text-content-primary">{title}</Dialog.Title>
              {subtitle ? <Dialog.Description className="truncate text-body-sm text-content-secondary">{subtitle}</Dialog.Description> : null}
            </div>
          </div>
          <div className="flex-1 overflow-auto p-4 text-body-md text-content-primary">{children}</div>
          {footer ? <div className="flex items-center justify-end gap-2 border-t border-border-secondary px-4 py-3">{footer}</div> : null}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
