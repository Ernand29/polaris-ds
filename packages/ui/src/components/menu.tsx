"use client";
import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { cn } from "../lib/utils";

export type MenuAction = { label: string; onSelect?: () => void; danger?: boolean; disabled?: boolean };

/** Dropdown action menu anchored to a trigger element. */
export function ActionMenu({
  trigger,
  items,
  align = "end",
  className,
}: {
  trigger: React.ReactNode;
  items: MenuAction[];
  align?: "start" | "center" | "end";
  className?: string;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger render={(React.isValidElement(trigger) ? trigger : <button type="button">{trigger}</button>) as React.ReactElement<Record<string, unknown>>} />
      <Menu.Portal>
        <Menu.Positioner align={align} sideOffset={6}>
          <Menu.Popup data-motion="popup" className={cn("z-50 min-w-44 rounded-lg bg-surface-card p-1 shadow-popover outline-none", className)}>
            {items.map((it) => (
              <Menu.Item
                key={it.label}
                disabled={it.disabled}
                onClick={it.onSelect}
                className={cn(
                  "flex cursor-pointer items-center rounded-sm px-2.5 py-1.5 text-body-md outline-none select-none hover:bg-surface-hover data-disabled:cursor-not-allowed data-disabled:text-content-disabled",
                  it.danger ? "text-content-critical" : "text-content-primary",
                )}
              >
                {it.label}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** Canonical name for simple action menus (kept as alias so both import paths work). */
export const MenuList = ActionMenu;
