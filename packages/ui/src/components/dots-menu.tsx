"use client";
import * as React from "react";
import { Ellipsis } from "lucide-react";
import { ActionMenu, type MenuAction } from "./menu";

/** Ellipsis trigger for row-level actions in index tables and resource lists. */
export function DotsMenu({ items, label = "Actions" }: { items: MenuAction[]; label?: string }) {
  return (
    <ActionMenu
      items={items}
      trigger={
        <button type="button" aria-label={label} className="grid size-7 cursor-pointer place-items-center rounded-full text-icon-secondary hover:bg-surface-hover">
          <Ellipsis className="size-4" />
        </button>
      }
    />
  );
}
