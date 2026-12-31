"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import type { MenuAction } from "./menu";

/** Right-click menu over a region (table rows, canvas tiles). Keyboard users get the trigger button. */
export function ContextMenu({ items, children, className }: { items: MenuAction[]; children: React.ReactNode; className?: string }) {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  React.useEffect(() => {
    const close = () => setPos(null);
    window.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
    };
  }, []);
  return (
    <div
      className={cn("relative", className)}
      onContextMenu={(e) => {
        e.preventDefault();
        setPos({ x: e.clientX, y: e.clientY });
      }}
    >
      {children}
      {pos ? (
        <div
          role="menu"
          data-motion="popup"
          className="fixed z-50 min-w-44 rounded-lg bg-surface-card p-1 shadow-popover"
          style={{ left: pos.x, top: pos.y }}
        >
          {items.map((it) => (
            <button
              key={it.label}
              type="button"
              role="menuitem"
              onClick={() => {
                setPos(null);
                it.onSelect?.();
              }}
              className={cn("flex w-full cursor-pointer items-center rounded-sm px-2.5 py-1.5 text-left text-body-md hover:bg-surface-hover", it.danger ? "text-content-critical" : "text-content-primary")}
            >
              {it.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
