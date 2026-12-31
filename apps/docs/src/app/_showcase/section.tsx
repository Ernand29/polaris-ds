import * as React from "react";

/** Geist's exact showcase section shell: 32px title, 16px note, hairline top border, same spacing. */
export function SectionShell({ id, group, title, note, children }: { id: string; group: string; title: string; note?: string; children?: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-26 flex-col gap-6 border-t border-border px-6 py-14 md:px-10 lg:scroll-mt-14">
      <header className="flex max-w-170 flex-col gap-2">
        <p className="text-body-md text-content-tertiary">{group}</p>
        <h2 id={`${id}-title`} className="text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-pretty text-content-primary">{title}</h2>
        {note ? <p className="text-[16px] leading-[24px] text-pretty text-content-secondary">{note}</p> : null}
      </header>
      {children}
    </section>
  );
}
