import { ArrowUpRight } from "lucide-react";
import { Badge } from "@polaris-ds/ui/components/badge";
import { ShopifyLogo } from "@polaris-ds/ui/components/shopify-logo";
import { ThemeSwitcher } from "@polaris-ds/ui/components/theme-switcher";
import { buttonVariants } from "@polaris-ds/ui/lib/button-variants";
import { componentRegistry, exampleLinks, foundationLinks, patternLinks, sections } from "./_showcase/registry";
import { ShowcaseGrid } from "./_showcase/showcase-grid";
import { Foundations } from "./_showcase/foundations";
import { NotificationSettingsExample } from "./_showcase/examples";

const stats = [
  { value: componentRegistry.length, label: "Components" },
  { value: 106, label: "Color roles" },
  { value: 15, label: "Type presets" },
  { value: 18, label: "Shadows" },
  { value: patternLinks.length, label: "Pattern screens" },
];

function NavLabel({ children }: { children: React.ReactNode }) {
  return <span className="px-2 pb-1 text-body-sm font-medium text-content-tertiary">{children}</span>;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-subtle text-content-primary">
      <header className="sticky top-0 z-40 border-b border-border-secondary bg-surface-card">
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

      <div className="mx-auto flex w-full max-w-360 flex-1">
        <aside className="sticky top-0 -mt-14 hidden h-dvh w-64 shrink-0 overflow-y-auto border-r border-border-secondary pt-14 lg:block">
          <div className="flex flex-col gap-6 px-4 pb-24 pt-8">
            <nav aria-label="Foundations" className="flex flex-col gap-0.5">
              <NavLabel>Foundations</NavLabel>
              {foundationLinks.map((l) => (
                <a key={l.href} href={l.href} className="rounded-sm px-2 py-1.5 text-label-md text-content-secondary hover:bg-surface-hover hover:text-content-primary">{l.label}</a>
              ))}
            </nav>
            <nav aria-label="Components" className="flex flex-col gap-0.5">
              <NavLabel>Components</NavLabel>
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="rounded-sm px-2 py-1.5 text-label-md text-content-secondary hover:bg-surface-hover hover:text-content-primary">{s.title}</a>
              ))}
            </nav>
            <nav aria-label="Examples" className="flex flex-col gap-0.5">
              <NavLabel>Examples</NavLabel>
              {exampleLinks.map((l) => (
                <a key={l.href} href={l.href} className="rounded-sm px-2 py-1.5 text-label-md text-content-secondary hover:bg-surface-hover hover:text-content-primary">{l.label}</a>
              ))}
            </nav>
            <nav aria-label="Patterns" className="flex flex-col gap-0.5">
              <NavLabel>Patterns</NavLabel>
              {patternLinks.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center justify-between rounded-sm px-2 py-1.5 text-label-md text-content-secondary hover:bg-surface-hover hover:text-content-primary">
                  {p.label}
                  <ArrowUpRight className="size-3.5 text-content-tertiary" />
                </a>
              ))}
            </nav>
            <div className="px-2 text-body-sm text-content-tertiary">Every component ships with a <span className="font-mono">.meta.ts</span>: when not to use it, what to use instead and a canonical example.</div>
          </div>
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

          <section id="example-notifications" className="scroll-mt-14 border-t border-border-secondary px-6 py-12 md:px-10">
            <header className="mb-6 flex max-w-2xl flex-col gap-1.5">
              <span className="font-mono text-mono-sm text-content-tertiary">Examples</span>
              <h2 className="text-display-sm text-content-primary">Notification settings</h2>
              <p className="text-body-md text-content-secondary">A composite screen built only from the package: SettingsLayout, Card, RadioGroup, Checkbox, Select, Input, Banner and Button — the admin equivalent of geist’s “together” example.</p>
            </header>
            <NotificationSettingsExample />
          </section>

          <footer className="border-t border-border-secondary px-6 py-8 text-body-sm text-content-tertiary md:px-10">Polaris Admin design system · unofficial · built with Next.js 16, Tailwind v4 and React 19.</footer>
        </main>
      </div>
    </div>
  );
}
