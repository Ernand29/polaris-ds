"use client";
import * as React from "react";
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
import { Feedback } from "@polaris-ds/ui/components/feedback";
import { toast } from "@polaris-ds/ui/components/toast";
import { SectionShell } from "./section";

const settingsNav = [
  { value: "general", label: "General", icon: <Bell /> },
  { value: "billing", label: "Billing", icon: <MessageSquare /> },
  { value: "notifications", label: "Notifications", icon: <Mail /> },
  { value: "shipping", label: "Shipping", icon: <Truck /> },
  { value: "marketing", label: "Marketing", icon: <Megaphone /> },
];

type Prefs = {
  newOrder: boolean;
  refunds: boolean;
  lowStock: boolean;
  shipping: "all" | "paid" | "none";
  digest: "realtime" | "daily" | "weekly";
  replyTo: string;
};

const DEFAULTS: Prefs = { newOrder: true, refunds: true, lowStock: false, shipping: "all", digest: "daily", replyTo: "ernando.taufiq29@gmail.com" };
const STORAGE_KEY = "polaris-notification-settings";
const DIGEST_LABEL: Record<Prefs["digest"], string> = { realtime: "As they happen", daily: "Daily summary · 08:00", weekly: "Weekly summary · Monday" };

/** Composite example: a working admin notification settings screen built only from package components. */
export function NotificationSettingsExample() {
  const [section, setSection] = React.useState("notifications");
  const [saved, setSaved] = React.useState<Prefs>(DEFAULTS);
  const [draft, setDraft] = React.useState<Prefs>(DEFAULTS);
  const [saving, setSaving] = React.useState(false);
  const [notice, setNotice] = React.useState<{ state: "loading" | "success"; text: string } | null>(null);
  const [error, setError] = React.useState<string | undefined>();

  React.useEffect(() => {
    // Deferred one tick so hydration finishes with the server defaults before restoring saved settings.
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Prefs>) };
          setSaved(parsed);
          setDraft(parsed);
        }
      } catch {
        /* storage unavailable: keep defaults */
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);
  const set = (patch: Partial<Prefs>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setNotice(null);
  };

  const save = () => {
    const email = draft.replyTo.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address, like name@example.com");
      setNotice(null);
      return;
    }
    setError(undefined);
    setSaving(true);
    setNotice({ state: "loading", text: "Saving notification settings…" });
    window.setTimeout(() => {
      const next = { ...draft, replyTo: email };
      setSaved(next);
      setDraft(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore quota / private mode */
      }
      setSaving(false);
      setNotice({ state: "success", text: `Saved — ${DIGEST_LABEL[next.digest]} · reply-to ${next.replyTo}` });
      toast.success("Notification settings saved", { description: `${DIGEST_LABEL[next.digest]} · ${next.replyTo}` });
    }, 550);
  };

  const discard = () => {
    setDraft(saved);
    setError(undefined);
    setNotice(null);
    toast("Changes discarded");
  };

  const current = settingsNav.find((s) => s.value === section);
  return (
    <div className="overflow-hidden rounded-lg border border-border-secondary shadow-100">
      <SettingsLayout title="Settings" storeName="My Store" value={section} onValueChange={setSection} items={settingsNav} className="min-h-[620px] rounded-none">
        {section !== "notifications" ? (
          <div className="mx-auto max-w-2xl">
            <Card radius="lg" className="flex flex-col gap-1.5 p-5">
              <h3 className="text-heading-lg text-content-primary">{current?.label} settings</h3>
              <p className="text-body-md text-content-secondary">This example builds one working screen. Pick <span className="font-medium text-content-primary">Notifications</span> in the panel to try the form.</p>
              <div><Button variant="secondary" size="sm" className="mt-2" onClick={() => setSection("notifications")}>Open Notifications</Button></div>
            </Card>
          </div>
        ) : (
          <form
            noValidate
            className="mx-auto flex max-w-2xl flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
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
                <Checkbox label="New order placed" help="Send an email whenever a customer completes checkout." checked={draft.newOrder} onChange={(e) => set({ newOrder: e.target.checked })} />
                <Checkbox label="Order cancelled or refunded" checked={draft.refunds} onChange={(e) => set({ refunds: e.target.checked })} />
                <Checkbox label="Low stock alerts" help="Alert when inventory drops below the threshold." checked={draft.lowStock} onChange={(e) => set({ lowStock: e.target.checked })} />
              </div>
            </Card>

            <Card radius="lg" className="flex flex-col gap-4 p-4">
              <span className="text-heading-lg text-content-primary">Customer notifications</span>
              <RadioGroup
                name="customer-updates"
                legend="Send shipping updates"
                value={draft.shipping}
                onValueChange={(v) => set({ shipping: v as Prefs["shipping"] })}
                options={[
                  { value: "all", label: "For every order", description: "Shipping confirmation and delivery updates." },
                  { value: "paid", label: "Only after payment is captured" },
                  { value: "none", label: "Never", description: "Customers will not receive shipping emails." },
                ]}
              />
            </Card>

            <Card radius="lg" className="flex flex-col gap-4 p-4">
              <span className="text-heading-lg text-content-primary">Digest & sender</span>
              <Select label="Digest frequency" value={draft.digest} onChange={(e) => set({ digest: e.target.value as Prefs["digest"] })} options={[
                { value: "realtime", label: "As they happen" },
                { value: "daily", label: "Daily summary · 08:00" },
                { value: "weekly", label: "Weekly summary · Monday" },
              ]} />
              <Input
                label="Reply-to address"
                type="email"
                value={draft.replyTo}
                onChange={(e) => {
                  set({ replyTo: e.target.value });
                  if (error) setError(undefined);
                }}
                error={error}
                help={error ? undefined : "Replies to store emails will go to this address."}
              />
            </Card>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-h-6" aria-live="polite">
                {notice ? <Feedback state={notice.state}>{notice.text}</Feedback> : <span className="text-body-sm text-content-tertiary">{dirty ? "Unsaved changes" : "All changes saved"}</span>}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" onClick={discard} disabled={!dirty || saving}>Discard</Button>
                <Button variant="primary" type="submit" loading={saving}>Save notifications</Button>
              </div>
            </div>
          </form>
        )}
      </SettingsLayout>
    </div>
  );
}

/** Section wrapper matching the component sections (group label, 32px title, 16px note). */
export function ExamplesSection() {
  return (
    <SectionShell id="example-notifications" group="Examples" title="Notification settings" note="One real screen built only from the system. Change the checkboxes, radio, digest or reply-to address and press Save notifications — the save, discard, validation and toast all work.">
      <NotificationSettingsExample />
    </SectionShell>
  );
}
