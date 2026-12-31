"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

/** Page controls for long index tables. Shows compact neighbours around the current page. */
export function Pagination({
  page = 1,
  totalPages = 3,
  onPageChange,
  className,
}: {
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  className?: string;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1);
  const btn = "grid size-7 cursor-pointer place-items-center rounded-full text-body-sm outline-none transition-colors focus-visible:shadow-item-focus disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <nav aria-label="Pagination" className={cn("flex items-center gap-1.5", className)}>
      <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange?.(page - 1)} className={cn(btn, "border border-border bg-surface-card text-icon hover:bg-surface-hover")}>
        <ChevronLeft className="size-3.5" />
      </button>
      {pages.map((p, i) => (
        <React.Fragment key={p}>
          {i > 0 && p - pages[i - 1] > 1 ? <span className="px-0.5 text-content-tertiary">…</span> : null}
          <button type="button" aria-current={p === page ? "page" : undefined} onClick={() => onPageChange?.(p)} className={cn(btn, p === page ? "bg-accent font-semibold text-content-on-accent" : "font-medium text-content-primary hover:bg-surface-hover")}>
            {p}
          </button>
        </React.Fragment>
      ))}
      <button type="button" aria-label="Next page" disabled={page >= totalPages} onClick={() => onPageChange?.(page + 1)} className={cn(btn, "border border-border bg-surface-card text-icon hover:bg-surface-hover")}>
        <ChevronRight className="size-3.5" />
      </button>
    </nav>
  );
}
