"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type SideNavItem = { value: string; label: string; icon?: React.ReactNode; badge?: React.ReactNode; children?: { value: string; label: string }[] };

/** Primary admin navigation list (Home, Orders, Products…) with optional expanded children. */
export function SideNav({
  items,
  value,
  onValueChange,
  className,
}: {
  items: SideNavItem[];
  value: string;
  onValueChange?: (v: string) => void;
  className?: string;
}) {
  return (
    <nav aria-label="Admin" className={cn("flex w-full flex-col gap-0.5", className)}>
      {items.map((it) => {
        const active = it.value === value || it.children?.some((c) => c.value === value);
        return (
          <div key={it.value} className="flex flex-col">
            <button
              type="button"
              aria-current={it.value === value ? "page" : undefined}
              onClick={() => onValueChange?.(it.value)}
              className={cn(
                "flex h-[30px] w-full cursor-pointer items-center gap-2.5 rounded-[12px] px-2.5 text-left text-label-md font-medium outline-none transition-colors focus-visible:shadow-item-focus",
                active ? "bg-nav-item-active text-nav-foreground-strong" : "text-nav-foreground-soft hover:bg-nav-item-hover",
              )}
            >
              {it.icon ? <span className="grid size-4 shrink-0 place-items-center [&>svg]:size-4">{it.icon}</span> : null}
              <span className="flex-1 truncate">{it.label}</span>
              {it.badge}
            </button>
            {active && it.children?.length ? (
              <div className="flex flex-col">
                {it.children.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => onValueChange?.(c.value)}
                    className={cn(
                      "flex h-[30px] cursor-pointer items-center rounded-[12px] pl-9 pr-2.5 text-left text-label-md outline-none focus-visible:shadow-item-focus",
                      c.value === value ? "text-nav-foreground-strong" : "text-nav-foreground hover:text-nav-foreground-soft",
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
