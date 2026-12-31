"use client";
import * as React from "react";
import { typography } from "@polaris-ds/ui/lib/design-tokens.generated";

const typeClass: Record<string, string> = {
  "display-lg": "text-display-lg",
  "display-md": "text-display-md",
  "display-sm": "text-display-sm",
  "heading-lg": "text-heading-lg",
  "heading-md": "text-heading-md",
  "heading-sm": "text-heading-sm",
  "body-lg": "text-body-lg",
  "body-md": "text-body-md",
  "body-sm": "text-body-sm",
  "label-md": "text-label-md",
  "label-sm": "text-label-sm",
  "button-md": "text-button-md",
  "button-sm": "text-button-sm",
  "mono-md": "text-mono-md",
  "mono-sm": "text-mono-sm",
};

const weights: [string, string, string][] = [
  ["regular", "400", "font-normal"],
  ["medium", "500", "font-medium"],
  ["semibold", "600", "font-semibold"],
  ["bold", "700", "font-bold"],
];

const entries = Object.entries(typography);
const fallback = (t: (typeof typography)[keyof typeof typography]) =>
  `${t.fontSize}/${t.lineHeight} · ${t.fontWeight}${t.letterSpacing ? ` · ${t.letterSpacing}` : ""}`;

/** One row per preset. The specs column is read from the rendered text (font, size, line-height, weight, tracking). */
export function TypographySpecimen() {
  const refs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const [specs, setSpecs] = React.useState<string[]>(() => entries.map(([, t]) => fallback(t)));
  React.useEffect(() => {
    const read = () =>
      setSpecs(
        entries.map(([name], i) => {
          const el = refs.current[i];
          if (!el) return fallback(entries[i][1]);
          const cs = getComputedStyle(el);
          const family = cs.fontFamily.split(",")[0].replace(/["']/g, "");
          const ls = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
          void name;
          return `${family} · ${cs.fontSize}/${cs.lineHeight} · ${cs.fontWeight} · ${ls}`;
        }),
      );
    read();
    if (document.fonts?.ready) void document.fonts.ready.then(read);
  }, []);
  return (
    <div className="flex flex-col">
      <div className="hidden grid-cols-[170px_330px_1fr] gap-x-6 border-b border-border-secondary pb-2 text-body-sm text-content-tertiary md:grid">
        <span>Presets</span>
        <span>Measured from rendered text</span>
        <span>Sample</span>
      </div>
      {entries.map(([name, t], i) => (
        <div key={name} className="grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-b border-border-secondary py-3.5 md:grid-cols-[170px_330px_1fr]">
          <span className="font-mono text-[12px] leading-5 text-content-secondary">text-{name}</span>
          <span className="font-mono text-[12px] leading-5 text-content-tertiary">{specs[i] ?? fallback(t)}</span>
          <span ref={(el) => { refs.current[i] = el; }} className={`${typeClass[name]} truncate text-content-primary`}>
            {name.startsWith("mono") ? "akhm2z-0k.myshopify.com" : name.startsWith("display") ? "Order #1003 has been paid" : "Order #1003 is ready to fulfill"}
          </span>
        </div>
      ))}
      <div className="mt-8 flex flex-col">
        <span className="pb-2 text-body-sm text-content-tertiary">Weights</span>
        {weights.map(([label, num, cls]) => (
          <div key={label} className="flex items-baseline gap-6 border-b border-border-secondary py-2.5">
            <span className="w-40 shrink-0 font-mono text-[12px] text-content-tertiary">{label} · {num}</span>
            <span className={`${cls} text-body-lg text-content-primary`}>Order #1003 has been paid — Rp 349,000</span>
          </div>
        ))}
      </div>
    </div>
  );
}
