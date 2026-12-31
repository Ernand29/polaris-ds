"use client";
import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button, type ButtonProps } from "./button";

/** Copies a value to the clipboard and confirms with a check for 2 seconds. */
export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  ...props
}: Omit<ButtonProps, "children" | "iconBefore"> & { value: string; label?: string; copiedLabel?: string }) {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={copy}
      aria-live="polite"
      iconBefore={copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {...props}
    >
      {copied ? copiedLabel : label}
    </Button>
  );
}
