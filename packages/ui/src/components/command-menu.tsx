"use client";
import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { CornerDownLeft, Search, SlidersHorizontal } from "lucide-react";
import { cn } from "../lib/utils";

export type CommandItem = { id: string; label: string; group?: string };

/** Search-everything modal (⌘K): apps, customers, orders, products, sales channels. */
export function CommandMenu({
  open,
  onOpenChange,
  items,
  placeholder = "Find anything in My Store",
  onSelect,
  className,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: CommandItem[];
  placeholder?: string;
  onSelect?: (item: CommandItem) => void;
  className?: string;
}) {
  const [query, setQuery] = React.useState("");
  const list = (items ?? []).filter((i) => i.label.toLowerCase().includes(query.toLowerCase()));
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop data-motion="backdrop" className="fixed inset-0 z-50 bg-backdrop" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[17vh]">
          <Dialog.Popup data-motion="popup" className={cn("w-full max-w-[648px] overflow-hidden rounded-dialog bg-surface-card shadow-dialog outline-none", className)}>
            <Dialog.Title className="sr-only">Search</Dialog.Title>
            <div className="flex h-[60px] items-center gap-3 border-b border-border-secondary px-5">
              <Search aria-hidden className="size-4 text-icon-secondary" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="h-full flex-1 bg-transparent text-body-lg outline-none placeholder:text-content-secondary"
              />
              <SlidersHorizontal aria-hidden className="size-4 text-icon-secondary" />
            </div>
            {(items?.length ?? 0) > 0 ? (
              <div className="max-h-72 overflow-auto p-2">
                {list.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => {
                      onSelect?.(it);
                      onOpenChange?.(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-sm px-3 py-2 text-left text-body-md text-content-primary hover:bg-surface-hover"
                  >
                    {it.label}
                    {it.group ? <span className="text-body-sm text-content-tertiary">{it.group}</span> : null}
                  </button>
                ))}
                {list.length === 0 ? <p className="px-3 py-6 text-center text-body-md text-content-secondary">No results</p> : null}
              </div>
            ) : (
              <div className="flex h-[340px] items-center justify-center px-4">
                <span className="text-body-lg text-content-primary">{placeholder}</span>
              </div>
            )}
            <div className="flex h-12 items-center justify-end gap-2 border-t border-border-secondary px-5 text-body-sm text-content-tertiary">
              Open
              <span className="grid size-6 place-items-center rounded-sm border border-border text-icon-secondary"><CornerDownLeft className="size-3" /></span>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
