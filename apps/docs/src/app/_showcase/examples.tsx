import { Bell, Mail, MessageSquare, Truck, Megaphone } from "lucide-react";
import { SettingsLayout } from "@polaris-ds/ui/components/settings-layout";
import { Card } from "@polaris-ds/ui/components/card";
import { RadioGroup } from "@polaris-ds/ui/components/radio";
import { Checkbox } from "@polaris-ds/ui/components/checkbox";
import { Select } from "@polaris-ds/ui/components/select";
import { Input } from "@polaris-ds/ui/components/input";
import { Button } from "@polaris-ds/ui/components/button";
import { Banner } from "@polaris-ds/ui/components/banner";
import { Separator } from "@polaris-ds/ui/components/separator";

const settingsNav = [
  { value: "general", label: "General", icon: <Bell /> },
  { value: "billing", label: "Billing", icon: <MessageSquare /> },
  { value: "notifications", label: "Notifications", icon: <Mail /> },
  { value: "shipping", label: "Shipping", icon: <Truck /> },
  { value: "marketing", label: "Marketing", icon: <Megaphone /> },
];

/** Composite example: an admin notification settings screen built only from package components. */
export function NotificationSettingsExample() {
  return (
    <div className="overflow-hidden rounded-lg border border-border-secondary shadow-100">
      <SettingsLayout title="Settings" storeName="My Store" value="notifications" items={settingsNav} className="min-h-[620px] rounded-none">
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          <header className="flex flex-col gap-1">
            <h3 className="text-display-sm text-content-primary">Notification settings</h3>
            <p className="text-body-md text-content-secondary">Choose how you and your staff hear about orders, payouts and customer activity.</p>
          </header>

          <Banner tone="info" title="Staff emails">Staff members with permission to view orders receive order alerts automatically.</Banner>

          <Card radius="lg" className="flex flex-col gap-0 p-0">
            <div className="flex flex-col gap-1 p-4">
              <span className="text-heading-lg text-content-primary">Order notifications</span>
              <span className="text-body-md text-content-secondary">These emails are sent to the store contact address.</span>
            </div>
            <Separator />
            <div className="flex flex-col gap-3 p-4">
              <Checkbox label="New order placed" help="Send an email whenever a customer completes checkout." defaultChecked />
              <Checkbox label="Order cancelled or refunded" defaultChecked />
              <Checkbox label="Low stock alerts" help="Alert when inventory drops below the threshold." />
            </div>
          </Card>

          <Card radius="lg" className="flex flex-col gap-4 p-4">
            <span className="text-heading-lg text-content-primary">Customer notifications</span>
            <RadioGroup name="customer-updates" legend="Send shipping updates" options={[
              { value: "all", label: "For every order", description: "Shipping confirmation and delivery updates." },
              { value: "paid", label: "Only after payment is captured" },
              { value: "none", label: "Never", description: "Customers will not receive shipping emails." },
            ]} />
          </Card>

          <Card radius="lg" className="flex flex-col gap-4 p-4">
            <span className="text-heading-lg text-content-primary">Digest & sender</span>
            <Select label="Digest frequency" defaultValue="daily" options={[
              { value: "realtime", label: "As they happen" },
              { value: "daily", label: "Daily summary · 08:00" },
              { value: "weekly", label: "Weekly summary · Monday" },
            ]} />
            <Input label="Reply-to address" defaultValue="ernando.taufiq29@gmail.com" help="Replies to store emails will go to this address." />
          </Card>

          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary">Discard</Button>
            <Button variant="primary">Save notifications</Button>
          </div>
        </div>
      </SettingsLayout>
    </div>
  );
}

/** Section wrapper (group label, 32px title, note) matching the component sections. */
export function ExamplesSection() {
  return (
    <section id="example-notifications" className="scroll-mt-16 border-t border-border-secondary px-6 py-14 md:px-10">
      <header className="mb-6 flex max-w-2xl flex-col gap-2">
        <p className="text-body-md text-content-tertiary">Examples</p>
        <h2 className="text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-content-primary">Notification settings</h2>
        <p className="text-body-lg leading-[26px] text-content-secondary">One real screen built only from the system — the admin equivalent of geist’s “together” example.</p>
      </header>
      <NotificationSettingsExample />
    </section>
  );
}
