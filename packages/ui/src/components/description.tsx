import * as React from "react";
import { cn } from "../lib/utils";

export type DescriptionItem = { term: React.ReactNode; value: React.ReactNode };

/** Term/value pairs for detail summaries (subscription, order totals). */
export function DescriptionList({ items, className }: { items: DescriptionItem[]; className?: string }) {
  return (
    <dl className={cn("flex flex-col divide-y divide-border-secondary", className)}>
      {items.map((it, i) => (
        <div key={i} className="flex items-center justify-between gap-4 py-2">
          <dt className="text-body-md text-content-secondary">{it.term}</dt>
          <dd className="text-body-md font-medium text-content-primary">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
