import { Plus, History, Mic, AudioLines, PanelRight } from "lucide-react";
import { AdminShell, SetupCard } from "../_components/admin-shell";
import { Badge } from "@polaris-ds/ui/components/badge";
import { Button } from "@polaris-ds/ui/components/button";
import { StatusDot } from "@polaris-ds/ui/components/status-dot";

export default function HomePattern() {
  return (
    <AdminShell active="home">
      <div className="flex items-center gap-3">
        <StatusDot tone="locked">Selling locked</StatusDot>
        <Badge tone="accent" size="md">Unlock for Rp 18,000</Badge>
      </div>

      <div className="mx-auto mt-14 flex max-w-[680px] flex-col items-center gap-1">
        <h1 className="text-center text-[27px] font-semibold leading-[34px] tracking-[-0.54px] text-content-primary">Welcome to Shopify</h1>
        <p className="text-center text-[27px] font-semibold leading-[34px] tracking-[-0.54px] text-content-primary">Let’s set up <a href="#" className="underline decoration-2 underline-offset-4">My Store</a></p>
      </div>

      <div className="mx-auto mt-6 flex h-[108px] w-full max-w-[648px] flex-col justify-between rounded-xl border border-border-secondary bg-surface-card p-4 shadow-300">
        <span className="text-body-lg text-content-secondary">Create a product listing</span>
        <div className="flex items-center gap-4 text-body-md text-content-primary">
          <span className="grid size-6 place-items-center rounded-full bg-avatar-seed-4 text-[10px] font-bold text-white">S</span>
          <span className="ml-auto flex items-center gap-1.5 text-label-md"><History className="size-3.5" /> Recents</span>
          <Plus className="size-4" /><Mic className="size-4" /><AudioLines className="size-4" /><PanelRight className="size-4" />
        </div>
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-[960px] grid-cols-1 gap-3.5 md:grid-cols-3">
        <SetupCard title="Add something to sell" body="A title, a price, and a photo is enough to start selling. Add detail later." cta="Add product" art={<div className="flex items-center gap-2"><span className="size-8 rounded-full bg-highlight" /><span className="grid size-14 place-items-center rounded-lg border border-dashed border-border-tertiary bg-surface-card"><Plus className="size-4" /></span><span className="h-9 w-12 rounded-full bg-accent" /></div>} />
        <SetupCard title="Choose your store design" body="Start with a free theme. You can refine it once you’re selling." cta="Choose theme" art={<div className="flex items-end gap-2"><span className="h-14 w-16 rounded-md bg-surface-sunken" /><span className="h-16 w-20 rounded-md bg-fill" /><span className="grid h-16 w-14 place-items-center rounded-md bg-accent text-heading-lg text-content-on-accent">Aa</span></div>} />
        <SetupCard title="Set up payments" body="Choose a payment provider to let customers pay by card or digital wallet." cta="Activate payments" art={<div className="flex items-center"><span className="grid size-12 place-items-center rounded-lg bg-surface-card text-heading-md shadow-100">P</span><span className="grid h-10 w-20 place-items-center rounded-md bg-highlight text-button-sm text-white">VISA</span><span className="flex items-center rounded-lg bg-surface-card px-2 py-1.5 shadow-100"><span className="size-5 rounded-full bg-avatar-seed-5" /><span className="-ml-1.5 size-5 rounded-full bg-avatar-seed-2" /></span></div>} />
      </div>
      <div className="mt-6 flex justify-center"><Button variant="tertiary" size="sm">View setup guide</Button></div>
    </AdminShell>
  );
}
