import { Badge } from "@polaris-ds/ui/components/badge";
import { ShopifyLogo } from "@polaris-ds/ui/components/shopify-logo";
import { ThemeSwitcher } from "@polaris-ds/ui/components/theme-switcher";
import { buttonVariants } from "@polaris-ds/ui/lib/button-variants";
import { ArrowUpRight } from "lucide-react";
import { componentRegistry, patternLinks, sections } from "./_showcase/registry";
import { ShowcaseGrid } from "./_showcase/showcase-grid";
import { Foundations } from "./_showcase/foundations";

const stats = [
  { value: componentRegistry.length, label: "Components" },
  { value: 106, label: "Color roles" },
  { value: 15, label: "Type presets" },
  { value: 18, label: "Shadows" },
  { value: patternLinks.length, label: "Pattern screens" },
];

const foundationLinks = [
  { href: "#color", label: "Color" },
  { href: "#typography", label: "Typography" },
  { href: "#shape-depth", label: "Shape & depth" },
  { href: "#motion", label: "Motion" },
  { href: "#icons", label: "Icons" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-subtle text-content-primary">
      <header className="sticky top-0 z-40 border-b border-border-secondary bg-surface-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-360 items-center justify-between gap-4 px-5">
          <a href="#top" className="flex items-center gap-2.5">
            <ShopifyLogo label="Polaris Admin" size={22} />
            <Badge tone="neutral" className="hidden sm:inline-flex">Design System</Badge>
          </a>
          <div className="flex items-center gap-2">
            <a href="/patterns/home" className={buttonVariants({ variant: "secondary", size: "sm" })}>Patterns</a>
            <a href="https://github.com/Ernand29/polaris-ds" target="_blank" rel="noreferrer" className={buttonVariants({ variant: "secondary", size: "sm" })}>GitHub</a>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-360 gap-0">
        <aside className="sticky top-14 hidden max-h-160 w-64 shrink-0 flex-col gap-0.5 overflow-auto border-r border-border-secondary px-3 py-5 lg:flex">
          <span className="px-2 pb-1 text-body-sm font-medium text-content-tertiary">Foundations</span>
          {foundationLinks.map((l) => (
            <a key={l.href} href={l.href} className="rounded-sm px-2 py-1.5 text-label-md text-content-secondary hover:bg-surface-hover hover:text-content-primary">{l.label}</a>
          ))}
          <span className="mt-4 px-2 pb-1 text-body-sm font-medium text-content-tertiary">Components</span>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-sm px-2 py-1.5 text-label-md text-content-secondary hover:bg-surface-hover hover:text-content-primary">{s.title}</a>
          ))}
          <span className="mt-4 px-2 pb-1 text-body-sm font-medium text-content-tertiary">Patterns</span>
          {patternLinks.map((p) => (
            <a key={p.href} href={p.href} className="flex items-center justify-between rounded-sm px-2 py-1.5 text-label-md text-content-secondary hover:bg-surface-hover hover:text-content-primary">
              {p.label}
              <ArrowUpRight className="size-3.5 text-content-tertiary" />
            </a>
          ))}
          <div className="mt-4 border-t border-border-secondary px-2 pt-4 text-body-sm text-content-tertiary">Every component ships with a <span className="font-mono">.meta.ts</span>: when not to use it, what to use instead and a canonical example.</div>
        </aside>

        <main id="top" className="min-w-0 flex-1 bg-surface-card">
          <section className="flex flex-col gap-4 px-6 pb-10 pt-12 md:px-10">
            <span className="font-mono text-mono-sm text-content-tertiary">Shopify Admin · measured from store akhm2z-0k</span>
            <h1 className="max-w-2xl text-display-lg text-content-primary">Polaris Admin design system</h1>
            <p className="max-w-2xl text-body-lg text-content-secondary">Tokens, components and motion taken from the live Shopify admin. Unofficial — not affiliated with or endorsed by Shopify. Components use only semantic roles; screens may pass layout classes and nothing else.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <a href="/patterns/home" className={buttonVariants({ variant: "primary" })}>Open patterns</a>
              <a href="/patterns/add-product" className={buttonVariants({ variant: "secondary" })}>Add product screen</a>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {stats.map((s) => (
                <div key={s.label} className="flex min-w-28 flex-col rounded-lg bg-surface-subtle px-4 py-3">
                  <span className="text-display-sm text-content-primary">{s.value}</span>
                  <span className="text-body-sm text-content-secondary">{s.label}</span>
                </div>
              ))}
            </div>
          </section>

          <Foundations />

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-14 border-t border-border-secondary px-6 py-12 md:px-10">
              <header className="mb-6 flex max-w-2xl flex-col gap-1.5">
                <span className="font-mono text-mono-sm text-content-tertiary">Components</span>
                <h2 className="text-display-sm text-content-primary">{s.title}</h2>
                <p className="text-body-md text-content-secondary">{s.note}</p>
              </header>
              <ShowcaseGrid components={[...s.components]} />
            </section>
          ))}
          <footer className="border-t border-border-secondary px-6 py-8 text-body-sm text-content-tertiary md:px-10">Polaris Admin design system · unofficial · built with Next.js 16, Tailwind v4 and React 19.</footer>
        </main>
      </div>
    </div>
  );
}
