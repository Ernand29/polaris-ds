"use client";
import * as React from "react";
import { Button } from "./button";
import { Input } from "./input";

/** Type-to-confirm guard shown inside a destructive modal (delete store, remove staff). */
export function DestructiveConfirmationInput({
  confirmText,
  actionLabel = "Delete",
  onConfirm,
}: {
  confirmText: string;
  actionLabel?: string;
  onConfirm?: () => void;
}) {
  const [value, setValue] = React.useState("");
  const match = value.trim() === confirmText;
  return (
    <div className="flex flex-col gap-3">
      <Input
        label={
          <>
            Type <span className="font-semibold text-content-primary">{confirmText}</span> to confirm
          </>
        }
        value={value}
        onChange={(e) => setValue(e.target.value)}
        error={value.length > 0 && !match ? "Text doesn’t match" : undefined}
      />
      <div className="flex justify-end gap-2">
        <Button variant="critical" disabled={!match} onClick={onConfirm}>
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}
