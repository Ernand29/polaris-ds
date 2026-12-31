"use client";
import * as React from "react";
import { ChevronLeft, Search } from "lucide-react";
import { cn } from "../lib/utils";

/** Settings shell: dark settings list panel beside a white content surface. */
export function SettingsLayout({
  title = "Settings",
  storeName = "My Store",
  items,
  value,
  onValueChange,
  onBack,
  children,
  className,
}: {
  title?: string;
  storeName?: string;
  items: { value: string; label: string; icon?: React.ReactNode }[];
  value: string;
  onValueChange?: (v: string) => void;
  onBack?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const [q, setQ] = React.useState("");
  const list = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className={cn("flex min-h-[560px] w-full overflow-hidden rounded-lg bg-nav-surface", className)}>
      <aside className="flex w-[252px] shrink-0 flex-col gap-3 p-4 text-nav-foreground-soft">
        <button type="button" onClick={onBack} className="flex h-7 cursor-pointer items-center gap-2 self-start rounded-sm text-label-md font-semibold text-nav-foreground-strong outline-none focus-visible:shadow-item-focus">
          <ChevronLeft className="size-4" /> {title}
        </button>
        <label className="flex h-7 items-center gap-2 rounded-pill bg-nav-search px-2.5">
          <Search aria-hidden className="size-3.5 text-nav-foreground-quiet" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search settings" aria-label="Search settings" className="w-full bg-transparent text-body-md text-nav-foreground-soft outline-none placeholder:text-nav-foreground-quiet" />
        </label>
        <div className="text-label-md font-semibold text-nav-foreground-strong">{storeName}</div>
        <nav className="flex flex-col gap-0.5">
          {list.map((it) => (
            <button
              key={it.value}
              type="button"
              onClick={() => onValueChange?.(it.value)}
              className={cn(
                "flex h-[30px] cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 text-left text-label-md outline-none focus-visible:shadow-item-focus",
                it.value === value ? "bg-nav-item-active text-nav-foreground-strong" : "text-nav-foreground-soft hover:bg-nav-item-hover",
              )}
            >
              <span className="grid size-4 place-items-center [&>svg]:size-4">{it.icon}</span>
              {it.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 overflow-auto rounded-lg bg-surface-card p-6 text-content-primary">{children}</main>
    </div>
  );
}
