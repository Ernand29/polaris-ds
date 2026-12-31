"use client";
import * as React from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "./button";
import { Modal } from "./modal";

/** Confirmation dialog for irreversible actions (delete product, cancel subscription). */
export function DestructiveActionModal({
  open,
  onOpenChange,
  title,
  children,
  confirmLabel = "Delete",
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children?: React.ReactNode;
  confirmLabel?: string;
  onConfirm?: () => void;
}) {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      size="sm"
      description={
        <span className="mt-2 flex items-start gap-2 rounded-md bg-fill-critical p-3 text-content-critical">
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>This action can’t be undone.</span>
        </span>
      }
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button
            variant="critical"
            onClick={() => {
              onConfirm?.();
              onOpenChange(false);
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  );
}
