import { Github } from "lucide-react";
import { Snippet } from "@polaris-ds/ui/components/snippet";
import { motion, roleHex, typography } from "@polaris-ds/ui/lib/design-tokens.generated";
import { componentRegistry } from "./registry";
import { iconCount } from "./icons";

/** Landing hero at #top, sized like geist-ds: 64px title, 20/36 intro, stat strip, one-line source snippet. */
export function Hero() {
  const stats = [
    { value: componentRegistry.length, label: "Components" },
    { value: Object.keys(roleHex).length, label: "Color roles" },
    { value: Object.keys(typography).length, label: "Type presets" },
    { value: Object.keys(motion).length, label: "Motion tokens" },
    { value: iconCount, label: "Icons" },
  ];
  return (
    <section className="flex flex-col px-6 pb-12 pt-12 md:px-10">
      <span className="inline-flex h-6 w-fit items-center rounded-pill bg-surface-subtle px-2 text-[11px] font-medium text-content-secondary">
        Unofficial · ported 1:1 from Paper
      </span>
      <h1 className="mt-5 max-w-4xl text-[42px] font-semibold leading-[1.02] tracking-[-0.06em] text-content-primary md:text-[64px] md:leading-[64px]">
        Polaris Admin Design System
      </h1>
      <p className="mt-6 max-w-[720px] text-[20px] leading-[36px] text-content-secondary">
        Tokens, components and motion for building interfaces that look and behave like Shopify Admin. Everything on this page is the real component, in every state, in light and dark.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        <a href="#actions-inputs" className="inline-flex h-9 items-center justify-center rounded-[6px] bg-accent px-3 text-[14px] font-medium text-content-on-accent transition-colors hover:bg-accent-hover">
          Browse components
        </a>
        <a href="https://github.com/Ernand29/polaris-ds" target="_blank" rel="noreferrer" className="inline-flex h-9 items-center justify-center gap-2 rounded-[6px] bg-surface-card px-3 text-[14px] font-medium text-content-primary shadow-bevel transition-colors hover:bg-surface-hover">
          <Github className="size-4" /> View on GitHub
        </a>
      </div>
      <div className="mt-10 grid w-full grid-cols-2 overflow-hidden rounded-xl border border-border-secondary md:grid-cols-5">
        {stats.map((s, i) => (
          <div key={s.label} className={`flex flex-col gap-2 px-5 py-5 ${i % 2 === 1 ? "border-l border-border-secondary" : ""} ${i >= 2 ? "max-md:border-t max-md:border-border-secondary" : ""} ${i >= 1 ? "md:border-l md:border-border-secondary" : ""}`}>
            <span className="text-body-md text-content-secondary">{s.label}</span>
            <span className="text-[32px] font-semibold leading-none tracking-[-0.64px] text-content-primary">{s.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-10 flex w-full max-w-[904px] flex-col gap-2">
        <span className="text-body-md text-content-secondary">Get the source</span>
        <Snippet value="git clone https://github.com/Ernand29/polaris-ds" />
      </div>
    </section>
  );
}
