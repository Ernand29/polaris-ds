"use client";
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../lib/utils";

export type TabItem = { value: string; label: React.ReactNode; content?: React.ReactNode };

/** Segmented pill tabs for switching views inside an index card (All / Active / Drafts). */
export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = "pill",
  className,
}: {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  variant?: "pill" | "underline";
  className?: string;
}) {
  return (
    <BaseTabs.Root value={value} defaultValue={defaultValue ?? items[0]?.value} onValueChange={(v) => onValueChange?.(String(v))} className={className}>
      <BaseTabs.List className={cn("inline-flex items-center", variant === "pill" ? "gap-1 rounded-pill bg-fill p-0.5" : "gap-4 border-b border-border-secondary")}>
        {items.map((t) => (
          <BaseTabs.Tab
            key={t.value}
            value={t.value}
            className={cn(
              "cursor-pointer outline-none focus-visible:shadow-item-focus",
              variant === "pill"
                ? "h-7 rounded-pill px-3 text-button-sm font-medium text-content-secondary transition-colors data-active:bg-surface-card data-active:text-content-primary data-active:shadow-100"
                : "h-9 border-b-2 border-transparent px-1 text-label-md text-content-secondary data-active:border-accent data-active:text-content-primary",
            )}
          >
            {t.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      {items.map((t) =>
        t.content ? (
          <BaseTabs.Panel key={t.value} value={t.value} className="mt-4 outline-none">
            {t.content}
          </BaseTabs.Panel>
        ) : null,
      )}
    </BaseTabs.Root>
  );
}
