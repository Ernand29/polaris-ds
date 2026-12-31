"use client";
import * as React from "react";
import { demos } from "./demos";
import { exportNames } from "./export-names";
import type { SectionId } from "./registry";

type SectionDef = { id: SectionId; title: string; note: string; group: string; components: string[] };

/** Geist-style section: group label, 32px title, 16px note, then a hairline grid of cells. */
export function ShowcaseSection({ section }: { section: SectionDef }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="flex scroll-mt-16 flex-col gap-6 border-t border-border-secondary px-6 py-14 md:px-10">
      <header className="flex max-w-2xl flex-col gap-2">
        <p className="text-body-md text-content-tertiary">{section.group}</p>
        <h2 id={`${section.id}-title`} className="text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-content-primary">{section.title}</h2>
        <p className="text-body-lg leading-[26px] text-content-secondary">{section.note}</p>
      </header>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl bg-border-secondary ring-1 ring-border-secondary md:grid-cols-2 xl:grid-cols-3">
        {section.components.map((name) => {
          const Demo = demos[name];
          return (
            <div key={name} className="flex min-w-0 flex-col gap-4 bg-surface-card p-6">
              <span className="font-mono text-mono-sm text-content-tertiary">{exportNames[name] ?? name}</span>
              {Demo ? <Demo /> : <span className="text-body-sm text-content-critical">Missing demo</span>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
