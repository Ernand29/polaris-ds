import { AdminShell } from "../_components/admin-shell";
import { Store, CreditCard, Receipt, Users, Lock, Truck, Percent, MapPin, Bell, Globe, LayoutGrid, ShoppingCart, User } from "lucide-react";
import { SettingsLayout } from "@polaris-ds/ui/components/settings-layout";
import { PageHeader } from "@polaris-ds/ui/components/page-header";
import { Card } from "@polaris-ds/ui/components/card";
import { Input } from "@polaris-ds/ui/components/input";
import { Select } from "@polaris-ds/ui/components/select";
import { Checkbox } from "@polaris-ds/ui/components/checkbox";
import { RadioGroup } from "@polaris-ds/ui/components/radio";
import { Avatar } from "@polaris-ds/ui/components/avatar";
import { Badge } from "@polaris-ds/ui/components/badge";
import { Button } from "@polaris-ds/ui/components/button";
import { Entity } from "@polaris-ds/ui/components/entity";
import { ChevronRight, Store as StoreIcon } from "lucide-react";

const items = [
  { value: "general", label: "General", icon: <Store /> },
  { value: "plan", label: "Plan", icon: <CreditCard /> },
  { value: "billing", label: "Billing", icon: <Receipt /> },
  { value: "users", label: "Users", icon: <Users /> },
  { value: "payments", label: "Payments", icon: <CreditCard /> },
  { value: "checkout", label: "Checkout", icon: <ShoppingCart /> },
  { value: "accounts", label: "Customer accounts", icon: <User /> },
  { value: "shipping", label: "Shipping and delivery", icon: <Truck /> },
  { value: "taxes", label: "Taxes and duties", icon: <Percent /> },
  { value: "locations", label: "Locations", icon: <MapPin /> },
  { value: "markets", label: "Markets", icon: <Globe /> },
  { value: "apps", label: "Apps", icon: <LayoutGrid /> },
  { value: "notifications", label: "Notifications", icon: <Bell /> },
  { value: "policies", label: "Policies", icon: <Lock /> },
];

export default function SettingsPattern() {
  return (
    <AdminShell active="settings">
      <SettingsLayout title="Settings" storeName="My Store" value="general" items={items} className="min-h-[660px]">
        <PageHeader title="My Store" actions={<Badge tone="neutral" size="md">Establishing seller health</Badge>} className="px-0" />
        <div className="mt-4 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
          <div className="flex min-w-0 flex-col gap-5">
            <Card radius="lg" className="overflow-hidden">
              <div className="bg-surface-subtle px-4 py-3 text-label-md text-content-primary">2 steps to unlock good seller health</div>
              <div className="flex items-center justify-between px-4 py-3.5"><Entity title="Add business details" action={<ChevronRight className="size-4 text-icon-secondary" />} /><span /></div>
              <SeparatorLine />
              <div className="flex items-center justify-between px-4 py-3.5"><Entity title="Fulfill orders" action={<ChevronRight className="size-4 text-icon-secondary" />} /><span /></div>
            </Card>

            <div className="flex flex-col gap-2">
              <h3 className="text-heading-lg text-content-primary">Business details</h3>
              <p className="text-body-md text-content-secondary">Business entity used for financial products, markets, apps, and taxes in this shop</p>
              <Card radius="lg" className="flex items-center justify-between px-4 py-3">
                <Entity icon={<StoreIcon className="size-4" />} title="My Store - entity" subtitle="Indonesia" />
                <Badge tone="neutral">ID</Badge>
              </Card>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-heading-lg text-content-primary">Store contact details</h3>
              <Card radius="lg" className="divide-y divide-border-secondary">
                <div className="flex items-center justify-between px-4 py-3.5"><Entity icon={<StoreIcon className="size-4" />} title="My Store" subtitle="ernando.taufiq29@gmail.com · No phone number" /><ChevronRight className="size-4 text-icon-secondary" /></div>
                <div className="flex items-center justify-between px-4 py-3.5"><Entity icon={<MapPin className="size-4" />} title="Store address" subtitle="Indonesia" /><ChevronRight className="size-4 text-icon-secondary" /></div>
              </Card>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-heading-lg text-content-primary">Store defaults</h3>
              <Card radius="lg" className="flex flex-col gap-4 p-4">
                <Select label="Unit system" defaultValue="metric" options={[{ value: "metric", label: "Metric system" }, { value: "imperial", label: "Imperial system" }]} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input label="Order ID prefix" defaultValue="#" />
                  <Input label="Order ID suffix" placeholder="Optional" />
                </div>
                <RadioGroup name="order-status" legend="Order processing" options={[{ value: "paid", label: "After an order has been paid" }, { value: "fulfilled", label: "After an order has been fulfilled and paid, or when all items have been refunded" }]} />
                <Checkbox label="Automatically archive the order" help="The order will be removed from your list of open orders." defaultChecked />
              </Card>
            </div>
          </div>

          <aside className="flex flex-col gap-3">
            <Card radius="lg" className="flex flex-col gap-3 p-4">
              <span className="text-heading-md text-content-primary">Store profile</span>
              <div className="flex items-center gap-2"><Avatar name="Ernando Taufiq" /><div className="flex flex-col"><span className="text-label-md text-content-primary">Ernando Taufiq</span><span className="text-body-sm text-content-secondary">Owner · Indonesia</span></div></div>
              <Button variant="secondary" size="sm">Edit profile</Button>
            </Card>
            <Card radius="lg" className="flex flex-col gap-2 p-4">
              <span className="text-heading-md text-content-primary">Plan</span>
              <p className="text-body-md text-content-secondary">Trial ends in 3 days. Subscribe for Rp 18,000 to keep selling.</p>
              <Button variant="primary" size="sm">Choose plan</Button>
            </Card>
          </aside>
        </div>
      </SettingsLayout>
    </AdminShell>
  );
}

function SeparatorLine() {
  return <div className="mx-4 h-px bg-border-secondary" />;
}
