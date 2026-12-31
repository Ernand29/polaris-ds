import * as React from "react";
import { Home, Inbox, Tag, Users, Gauge, BadgePercent, Image as ImageIcon, Globe, BarChart3, Settings, ChevronRight, Search } from "lucide-react";
import { PolarisIcon } from "@polaris-ds/ui/components/polaris-icon";
import { SideNav } from "@polaris-ds/ui/components/side-nav";
import { Button } from "@polaris-ds/ui/components/button";

const nav = [
  { value: "home", label: "Home", icon: <Home /> },
  { value: "orders", label: "Orders", icon: <Inbox />, children: [{ value: "drafts", label: "Drafts" }] },
  { value: "products", label: "Products", icon: <Tag />, children: [{ value: "collections", label: "Collections" }, { value: "inventory", label: "Inventory" }] },
  { value: "customers", label: "Customers", icon: <Users /> },
  { value: "growth", label: "Growth", icon: <Gauge /> },
  { value: "discounts", label: "Discounts", icon: <BadgePercent /> },
  { value: "content", label: "Content", icon: <ImageIcon /> },
  { value: "markets", label: "Markets", icon: <Globe /> },
  { value: "analytics", label: "Analytics", icon: <BarChart3 /> },
];

/** Dark admin rail + white surface. Layout only; the screen content is passed as children. */
export function AdminShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-nav-surface p-1 text-body-md">
      <aside className="flex w-[220px] shrink-0 flex-col gap-2 px-2.5 py-3 text-nav-foreground-soft">
        <div className="flex items-center justify-between px-1.5">
          <PolarisIcon size={24} label="Shopify" />
          <span className="text-body-sm text-nav-foreground">⌘K</span>
        </div>
        <div className="flex h-7 items-center gap-2 rounded-pill bg-nav-search px-2.5 text-nav-foreground">
          <Search className="size-3.5" /> <span className="text-body-md">Search</span>
        </div>
        <SideNav items={nav} value={active} className="mt-1" />
        <div className="mt-1 flex flex-col gap-0.5 border-t border-nav-border pt-2">
          <a href="/patterns/settings" className="flex h-[30px] items-center gap-2.5 rounded-[12px] px-2.5 text-label-md text-nav-foreground-soft hover:bg-nav-item-hover"><Settings className="size-4" /> Settings</a>
          <div className="flex h-[30px] items-center gap-2.5 px-2.5">
            <span className="grid size-5 place-items-center rounded-[6px] bg-brand-yellow text-[9px] font-semibold text-content-on-brand-yellow">MS</span>
            <span className="text-label-md font-[450] text-nav-foreground-soft">My Store</span>
          </div>
        </div>
        <div className="mt-auto flex flex-col gap-2 border-t border-nav-border px-1 pt-3">
          <span className="text-label-md text-white">Trial ends in 3 days</span>
          <Button variant="secondary" size="md" className="w-full">Subscribe for Rp 18,000</Button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 rounded-[16px] bg-surface-card px-6 py-4 shadow-container">{children}</main>
    </div>
  );
}

export function Crumb({ label, href }: { label: string; href?: string }) {
  return (
    <a href={href ?? "#"} className="inline-flex items-center gap-1 text-body-md text-content-secondary hover:text-content-primary">
      {label}
      <ChevronRight className="hidden size-3.5" />
    </a>
  );
}

export function SetupCard({ title, body, cta, art }: { title: string; body: string; cta: string; art: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-lg border border-border-secondary bg-surface-card p-3.5 shadow-100">
      <div className="grid h-36 place-items-center rounded-md bg-surface-subtle">{art}</div>
      <span className="mt-3.5 text-heading-lg text-content-primary">{title}</span>
      <p className="mt-1 text-body-md text-content-secondary">{body}</p>
      <div className="mt-4"><Button variant="secondary">{cta}</Button></div>
    </div>
  );
}

