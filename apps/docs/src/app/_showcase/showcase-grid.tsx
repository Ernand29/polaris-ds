"use client";
import * as React from "react";
import { demos } from "./demos";

/** Client grid: renders one demo per registry component with its name. */
export function ShowcaseGrid({ components }: { components: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-border-secondary ring-1 ring-border-secondary md:grid-cols-2 xl:grid-cols-3">
      {components.map((name) => {
        const Demo = demos[name];
        return (
          <div key={name} className="flex min-w-0 flex-col gap-4 bg-surface-card p-6">
            <span className="font-mono text-mono-sm text-content-tertiary">{name}</span>
            <div className="flex min-h-16 flex-wrap items-center gap-2">{Demo ? <Demo /> : <span className="text-body-sm text-content-critical">Missing demo</span>}</div>
          </div>
        );
      })}
    </div>
  );
}
