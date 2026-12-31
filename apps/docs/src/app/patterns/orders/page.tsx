import { Inbox } from "lucide-react";
import { AdminShell } from "../_components/admin-shell";
import { Card } from "@polaris-ds/ui/components/card";
import { EmptyState } from "@polaris-ds/ui/components/empty-state";
import { PageHeader } from "@polaris-ds/ui/components/page-header";
import { Button } from "@polaris-ds/ui/components/button";
import { LoadingDots } from "@polaris-ds/ui/components/loading-dots";

export default function OrdersPattern() {
  return (
    <AdminShell active="orders">
      <PageHeader icon={<Inbox className="size-4" />} title="Orders" />
      <div className="mt-3">
        <Card radius="lg" className="overflow-hidden">
          <EmptyState
            illustration={<div className="flex h-28 w-32 items-end justify-center"><div className="h-24 w-20 rounded-lg border border-border-secondary bg-surface-card p-2 shadow-300"><div className="h-1.5 w-10 rounded-full bg-highlight" /><div className="mt-2 h-4 w-8 rounded-sm bg-surface-info" /><div className="mt-2 h-5 w-5 rounded-full bg-fill-critical" /></div></div>}
            title="Your orders will show here"
            action={<Button variant="primary">Subscribe for Rp 18,000</Button>}
          >
            To get orders and accept payments from customers, you need to subscribe. You’ll only be charged for your plan after your free trial ends.
          </EmptyState>
        </Card>
        <p className="mt-4 text-center text-label-md text-content-primary">Learn more about orders</p>
        <div className="mt-10 flex justify-center"><LoadingDots label="Sidekick thinking" /></div>
      </div>
    </AdminShell>
  );
}
