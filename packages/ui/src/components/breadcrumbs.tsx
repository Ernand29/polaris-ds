import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

/** Hierarchical trail back to an index page (Products / Add product). */
export function Breadcrumbs({
  items,
  className,
}: {
  items: { label: React.ReactNode; href?: string; onClick?: () => void }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex min-w-0 items-center gap-1.5 text-body-md", className)}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        const cls = cn("truncate rounded-xs outline-none focus-visible:shadow-item-focus", last ? "font-semibold text-content-primary" : "text-content-secondary hover:text-content-primary");
        return (
          <React.Fragment key={i}>
            {i > 0 ? <ChevronRight aria-hidden className="size-3.5 shrink-0 text-content-tertiary" /> : null}
            {it.href ? (
              <a href={it.href} className={cls}>{it.label}</a>
            ) : it.onClick ? (
              <button type="button" onClick={it.onClick} className={cn(cls, "cursor-pointer")}>{it.label}</button>
            ) : (
              <span aria-current={last ? "page" : undefined} className={cls}>{it.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
