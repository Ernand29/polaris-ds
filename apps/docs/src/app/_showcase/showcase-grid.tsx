"use client";
import * as React from "react";
import { demos } from "./demos";
import { exportNames } from "./export-names";
import type { SectionId } from "./registry";
import { SectionShell } from "./section";

type SectionDef = { id: SectionId; title: string; note: string; group: string; components: string[]; cols?: 2 | 3 | 4; wide?: string[] };

/** Geist-style hairline grid (container-query columns) with cells labelled by export name. */
export function ShowcaseSection({ section }: { section: SectionDef }) {
  const cols = section.cols ?? 3;
  const gridCols =
    cols === 2 ? "grid-cols-1 @min-[40rem]:grid-cols-2" : cols === 4 ? "grid-cols-1 @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-4" : "grid-cols-1 @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3";
  const wide = new Set(section.wide ?? []);
  return (
    <SectionShell id={section.id} group={section.group} title={section.title} note={section.note}>
      <div className={`grid ${gridCols} gap-px overflow-hidden rounded-md bg-border ring-1 ring-border`}>
        {section.components.map((name) => {
          const Demo = demos[name];
          return (
            <div key={name} className={`flex min-w-0 flex-col gap-4 bg-surface-page p-6 ${wide.has(name) ? "@min-[40rem]:col-span-2" : ""}`}>
              <span className="font-mono text-mono-sm text-content-tertiary">{exportNames[name] ?? name}</span>
              {Demo ? <Demo /> : <span className="text-body-sm text-content-critical">Missing demo</span>}
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}
