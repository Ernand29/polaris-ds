"use client";
import * as React from "react";
import {
  ArrowUpDown, Bold, ChevronRight, Copy, Home, Inbox, Italic, Package, Plus, Tag,
} from "lucide-react";
import { AddressInput } from "@polaris-ds/ui/components/address-input";
import { Avatar } from "@polaris-ds/ui/components/avatar";
import { AvatarGroup } from "@polaris-ds/ui/components/avatar-group";
import { Badge } from "@polaris-ds/ui/components/badge";
import { Banner } from "@polaris-ds/ui/components/banner";
import { Breadcrumbs } from "@polaris-ds/ui/components/breadcrumbs";
import { Button } from "@polaris-ds/ui/components/button";
import { ButtonGroup, ButtonGroupItem } from "@polaris-ds/ui/components/button-group";
import { Calendar } from "@polaris-ds/ui/components/calendar";
import { CalloutCard } from "@polaris-ds/ui/components/callout-card";
import { Card } from "@polaris-ds/ui/components/card";
import { Checkbox } from "@polaris-ds/ui/components/checkbox";
import { Choicebox } from "@polaris-ds/ui/components/choicebox";
import { ClearableInput } from "@polaris-ds/ui/components/clearable-input";
import { Code } from "@polaris-ds/ui/components/code";
import { CodeBlock } from "@polaris-ds/ui/components/code-block";
import { Collapse } from "@polaris-ds/ui/components/collapse";
import { Combobox } from "@polaris-ds/ui/components/combobox";
import { CommandMenu } from "@polaris-ds/ui/components/command-menu";
import { ContextMenu } from "@polaris-ds/ui/components/context-menu";
import { CopyButton } from "@polaris-ds/ui/components/copy-button";
import { DescriptionList } from "@polaris-ds/ui/components/description";
import { DestructiveActionModal } from "@polaris-ds/ui/components/destructive-action-modal";
import { DestructiveConfirmationInput } from "@polaris-ds/ui/components/destructive-confirmation-input";
import { DotsMenu } from "@polaris-ds/ui/components/dots-menu";
import { Drawer } from "@polaris-ds/ui/components/drawer";
import { EmptyState } from "@polaris-ds/ui/components/empty-state";
import { Entity } from "@polaris-ds/ui/components/entity";
import { ErrorCard } from "@polaris-ds/ui/components/error-card";
import { ErrorMessage } from "@polaris-ds/ui/components/error-message";
import { Feedback } from "@polaris-ds/ui/components/feedback";
import { Fieldset } from "@polaris-ds/ui/components/fieldset";
import { FileTree } from "@polaris-ds/ui/components/file-tree";
import { FilterParams } from "@polaris-ds/ui/components/filter-params";
import { Gauge } from "@polaris-ds/ui/components/gauge";
import { GridSystem } from "@polaris-ds/ui/components/grid-system";
import { Input } from "@polaris-ds/ui/components/input";
import { JsonView } from "@polaris-ds/ui/components/json-view";
import { KeyboardInput } from "@polaris-ds/ui/components/keyboard-input";
import { Label } from "@polaris-ds/ui/components/label";
import { LoadMoreButton } from "@polaris-ds/ui/components/load-more-button";
import { LoadingDots } from "@polaris-ds/ui/components/loading-dots";
import { ActionMenu } from "@polaris-ds/ui/components/menu";
import { MiddleTruncate } from "@polaris-ds/ui/components/middle-truncate";
import { Modal } from "@polaris-ds/ui/components/modal";
import { MultiSelect } from "@polaris-ds/ui/components/multi-select";
import { Note } from "@polaris-ds/ui/components/note";
import { PageHeader } from "@polaris-ds/ui/components/page-header";
import { Pagination } from "@polaris-ds/ui/components/pagination";
import { PieGauge } from "@polaris-ds/ui/components/pie-gauge";
import { PolarisIcon } from "@polaris-ds/ui/components/polaris-icon";
import { Popover } from "@polaris-ds/ui/components/popover";
import { Progress } from "@polaris-ds/ui/components/progress";
import { RadioGroup } from "@polaris-ds/ui/components/radio";
import { RelativeTime } from "@polaris-ds/ui/components/relative-time";
import { Scroller } from "@polaris-ds/ui/components/scroller";
import { SearchInput } from "@polaris-ds/ui/components/search-input";
import { Select } from "@polaris-ds/ui/components/select";
import { Separator } from "@polaris-ds/ui/components/separator";
import { SettingsLayout } from "@polaris-ds/ui/components/settings-layout";
import { Sheet } from "@polaris-ds/ui/components/sheet";
import { ShopifyLogo } from "@polaris-ds/ui/components/shopify-logo";
import { ShopifyWordmark } from "@polaris-ds/ui/components/shopify-wordmark";
import { ShowMore } from "@polaris-ds/ui/components/show-more";
import { SideNav } from "@polaris-ds/ui/components/side-nav";
import { Skeleton } from "@polaris-ds/ui/components/skeleton";
import { Slider } from "@polaris-ds/ui/components/slider";
import { Snippet } from "@polaris-ds/ui/components/snippet";
import { Spinner } from "@polaris-ds/ui/components/spinner";
import { SplitButton } from "@polaris-ds/ui/components/split-button";
import { StatusDot } from "@polaris-ds/ui/components/status-dot";
import { Switch } from "@polaris-ds/ui/components/switch";
import { Table } from "@polaris-ds/ui/components/table";
import { Tabs } from "@polaris-ds/ui/components/tabs";
import { Terminal } from "@polaris-ds/ui/components/terminal";
import { TextWithCopyButton } from "@polaris-ds/ui/components/text-with-copy-button";
import { Textarea } from "@polaris-ds/ui/components/textarea";
import { ThemeScope } from "@polaris-ds/ui/components/theme-scope";
import { ThemeScript } from "@polaris-ds/ui/components/theme-script";
import { ThemeSwitcher } from "@polaris-ds/ui/components/theme-switcher";
import { Thumbnail } from "@polaris-ds/ui/components/thumbnail";
import { toast } from "@polaris-ds/ui/components/toast";
import { Toaster } from "@polaris-ds/ui/components/toaster";
import { Toggle } from "@polaris-ds/ui/components/toggle";
import { Tooltip } from "@polaris-ds/ui/components/tooltip";

function ModalDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onOpenChange={setOpen} title="Add variant" description="Variants let customers pick size or colour." footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => setOpen(false)}>Add variant</Button></>}>
        <Input label="Variant title" defaultValue="Linen shirt — Blue / M" />
      </Modal>
    </>
  );
}
function DestructiveDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="critical" onClick={() => setOpen(true)}>Delete product</Button>
      <DestructiveActionModal open={open} onOpenChange={setOpen} title="Delete this product?">Linen shirt and its variants will be removed from all sales channels.</DestructiveActionModal>
    </>
  );
}
function SheetDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open sheet</Button>
      <Sheet open={open} onOpenChange={setOpen} title="Filters" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Clear</Button><Button variant="primary" onClick={() => setOpen(false)}>Apply</Button></>}>
        <Select label="Status" options={[{ value: "active", label: "Active" }, { value: "draft", label: "Draft" }]} />
      </Sheet>
    </>
  );
}
function DrawerDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit variant</Button>
      <Drawer open={open} onOpenChange={setOpen} title="Linen shirt — Blue / M" subtitle="Variant details" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => setOpen(false)}>Save</Button></>}>
        <Input label="Price" defaultValue="Rp 149.000" />
      </Drawer>
    </>
  );
}
function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open search</Button>
      <CommandMenu open={open} onOpenChange={setOpen} items={[{ id: "orders", label: "Orders", group: "Pages" }, { id: "products", label: "Products", group: "Pages" }, { id: "customers", label: "Customers", group: "Pages" }]} placeholder="Find anything in My Store" />
    </>
  );
}

export const demos: Record<string, React.ComponentType> = {
  "address-input": () => <div className="w-full max-w-sm"><AddressInput legend="Store address" defaultValue={{ city: "Jakarta" }} /></div>,
  "avatar": () => <div className="flex items-center gap-2"><Avatar name="Ernando Taufiq" /><Avatar name="My Store" size="sm" /><Avatar name="Ayu Lestari" size="lg" /></div>,
  "avatar-group": () => <AvatarGroup people={[{ name: "Ernando Taufiq" }, { name: "My Store" }, { name: "Ayu Lestari" }, { name: "Budi Santoso" }]} />,
  "badge": () => <div className="flex flex-wrap gap-1.5"><Badge>Neutral</Badge><Badge tone="success">Paid</Badge><Badge tone="info">Info</Badge><Badge tone="warning">Pending</Badge><Badge tone="critical">Failed</Badge><Badge tone="caution">On hold</Badge><Badge tone="ai">AI</Badge><Badge tone="accent">New</Badge></div>,
  "banner": () => <div className="flex w-full flex-col gap-2"><Banner tone="info" title="Trial ends in 3 days">Subscribe to keep selling after your trial.</Banner><Banner tone="warning" title="Selling locked">Unlock for Rp 18,000.</Banner><Banner tone="success" title="Published">Your product is live on Online Store.</Banner><Banner tone="critical" title="We couldn’t save your changes" onDismiss={() => {}}>Check your connection and try again.</Banner></div>,
  "breadcrumbs": () => <Breadcrumbs items={[{ label: "Products", href: "#" }, { label: "Add product" }]} />,
  "button": () => <div className="flex flex-wrap items-center gap-2"><Button variant="primary" iconBefore={<Plus className="size-3.5" />}>Add product</Button><Button variant="secondary">Choose theme</Button><Button variant="tertiary">Cancel</Button><Button variant="critical">Delete</Button><Button loading>Saving</Button><Button disabled>Unavailable</Button></div>,
  "button-group": () => <ButtonGroup><ButtonGroupItem active>All</ButtonGroupItem><ButtonGroupItem>Active</ButtonGroupItem><ButtonGroupItem>Drafts</ButtonGroupItem></ButtonGroup>,
  "calendar": () => <Calendar month="December 2026" />,
  "callout-card": () => <CalloutCard title="Choose your store design" action={{ label: "Choose theme" }}>Start with a free theme. You can refine it once you’re selling.</CalloutCard>,
  "card": () => <Card title="Business details" subtitle="Store entity used for taxes and payments"><div className="px-4 pb-4 text-body-md text-content-secondary">My Store - entity · Indonesia</div></Card>,
  "checkbox": () => <div className="flex flex-col gap-2"><Checkbox label="Charge tax" defaultChecked /><Checkbox label="Track quantity" /><Checkbox label="Select all" indeterminate /><Checkbox label="Sell when out of stock" disabled /></div>,
  "choicebox": () => <Choicebox name="channel" options={[{ value: "online", title: "Online Store", description: "Sell on your branded website" }, { value: "pos", title: "Point of Sale", description: "Sell in person with Shopify POS" }]} />,
  "clearable-input": () => <div className="w-64"><ClearableInput label="Tag" defaultValue="Summer" /></div>,
  "code": () => <p className="text-body-md text-content-secondary">Requires the <Code>write_products</Code> scope.</p>,
  "code-block": () => <CodeBlock language="graphql" code={"query {\n  shop {\n    name\n    currencyCode\n  }\n}"} />,
  "collapse": () => <Collapse title="Add options like size and color"><Input label="Option name" placeholder="Size" /></Collapse>,
  "combobox": () => <div className="w-64"><Combobox label="Vendor" options={[{ value: "linen", label: "Linen Co." }, { value: "oak", label: "Oak Studio" }, { value: "nusantara", label: "Nusantara Goods" }]} /></div>,
  "command-menu": CommandDemo,
  "context-menu": () => <ContextMenu items={[{ label: "Copy order ID" }, { label: "Archive order" }, { label: "Cancel order", danger: true }]}><div className="rounded-md border border-dashed border-border bg-surface-subtle px-4 py-3 text-body-md text-content-secondary">Right-click this row</div></ContextMenu>,
  "copy-button": () => <CopyButton value="akhm2z-0k.myshopify.com" />,
  "description": () => <DescriptionList className="w-64" items={[{ term: "Plan", value: "Trial" }, { term: "Currency", value: "IDR (Rp)" }, { term: "Orders", value: "0" }]} />,
  "destructive-action-modal": DestructiveDemo,
  "destructive-confirmation-input": () => <div className="w-72"><DestructiveConfirmationInput confirmText="my-store" /></div>,
  "dots-menu": () => <DotsMenu items={[{ label: "Edit" }, { label: "Duplicate" }, { label: "Archive" }, { label: "Delete", danger: true }]} />,
  "drawer": DrawerDemo,
  "empty-state": () => <div className="w-full rounded-lg border border-border-secondary"><EmptyState title="Your orders will show here" action={<Button variant="primary">Subscribe for Rp 18,000</Button>}>To get orders and accept payments from customers, you need to subscribe.</EmptyState></div>,
  "entity": () => <Entity title="My Store" subtitle="akhm2z-0k.myshopify.com" action={<ChevronRight className="size-4 text-icon-secondary" />} />,
  "error-card": () => <ErrorCard title="We couldn’t load payouts">Check your connection and try again.</ErrorCard>,
  "error-message": () => <ErrorMessage>SKU must be unique</ErrorMessage>,
  "feedback": () => <div className="flex flex-col gap-1.5"><Feedback state="loading">Saving…</Feedback><Feedback state="success">Product saved</Feedback><Feedback state="error">Couldn’t save changes</Feedback></div>,
  "fieldset": () => <Fieldset legend="Store defaults" description="Applies to new orders"><Input label="Prefix" defaultValue="#" /><Input label="Suffix" placeholder="Optional" /></Fieldset>,
  "file-tree": () => <FileTree className="w-64" nodes={[{ name: "templates", children: [{ name: "theme.liquid" }, { name: "product.json" }] }, { name: "config", children: [{ name: "settings_schema.json" }] }]} />,
  "filter-params": () => <FilterParams filters={[{ key: "status", label: "Status: Paid" }, { key: "date", label: "Date: Last 30 days" }]} onAdd={() => {}} onClear={() => {}} />,
  "gauge": () => <Gauge value={72} label="Store health" />,
  "grid-system": () => <GridSystem columns={3} gap="sm">{[1, 2, 3].map((n) => <div key={n} className="rounded-md bg-surface-subtle p-3 text-body-md text-content-secondary">Tile {n}</div>)}</GridSystem>,
  "input": () => <div className="w-64"><Input label="Product title" defaultValue="Linen shirt" help="Shown on the product page" /></div>,
  "json-view": () => <JsonView data={{ id: 1001, status: "paid", total: "Rp 349.000" }} />,
  "keyboard-input": () => <p className="flex items-center gap-2 text-body-md text-content-secondary">Open search <KeyboardInput>⌘K</KeyboardInput></p>,
  "label": () => <Label htmlFor="demo-price">Price</Label>,
  "load-more-button": () => <div className="w-72 overflow-hidden rounded-md border border-border-secondary"><LoadMoreButton loading={false} /></div>,
  "loading-dots": () => <LoadingDots />,
  "menu": () => <ActionMenu trigger={<Button>More actions</Button>} items={[{ label: "Duplicate" }, { label: "Export" }, { label: "Delete", danger: true }]} />,
  "middle-truncate": () => <MiddleTruncate text="gid://shopify/Product/1234567890123" />,
  "modal": ModalDemo,
  "multi-select": () => <div className="w-72"><MultiSelect label="Collections" options={["Summer", "New arrivals", "Sale"]} defaultValue={["Summer"]} /></div>,
  "note": () => <div className="w-72"><Note>Customers see this price in IDR.</Note></div>,
  "page-header": () => <div className="w-full rounded-lg border border-border-secondary bg-surface-card px-2"><PageHeader icon={<Inbox className="size-4" />} title="Orders" actions={<Button size="sm">Export</Button>} /></div>,
  "pagination": () => <Pagination page={2} totalPages={6} />,
  "pie-gauge": () => <PieGauge value={40} label="Profile completeness" />,
  "polaris-icon": () => <PolarisIcon size={32} label="Shopify" />,
  "popover": () => <Popover trigger={<Button>Columns</Button>} title="Visible columns" actions={[{ label: "Apply" }]}>Choose which columns appear in the table.</Popover>,
  "progress": () => <div className="w-64"><Progress value={65} showLabel label="Import progress" /></div>,
  "radio": () => <RadioGroup name="processing" legend="Order processing" options={[{ value: "paid", label: "After an order has been paid" }, { value: "fulfilled", label: "After an order has been fulfilled and paid" }, { value: "never", label: "Never", disabled: true }]} />,
  "relative-time": () => <RelativeTime date="2026-12-31T16:25:00Z" now="2026-12-31T16:30:00Z" />,
  "scroller": () => <Scroller className="w-64"><div className="flex flex-col">{[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className="border-b border-border-secondary px-3 py-2 text-body-md last:border-b-0">Order #{1000 + n}</div>)}</div></Scroller>,
  "search-input": () => <SearchInput placeholder="Search and filter results" shortcut="Ctrl K" />,
  "select": () => <div className="w-64"><Select label="Unit system" defaultValue="metric" options={[{ value: "metric", label: "Metric system" }, { value: "imperial", label: "Imperial system" }]} /></div>,
  "separator": () => <div className="flex w-56 items-center gap-3 text-body-md text-content-secondary"><span>Orders</span><Separator className="flex-1" /><span>24</span></div>,
  "settings-layout": () => <div className="w-full max-w-2xl"><SettingsLayout value="general" items={[{ value: "general", label: "General" }, { value: "plan", label: "Plan" }, { value: "billing", label: "Billing" }, { value: "payments", label: "Payments" }]}><h3 className="text-display-md">My Store</h3><p className="mt-1 text-body-md text-content-secondary">Manage your store’s general settings.</p></SettingsLayout></div>,
  "sheet": SheetDemo,
  "shopify-logo": () => <ShopifyLogo />,
  "shopify-wordmark": () => <ShopifyWordmark className="text-display-md" />,
  "show-more": () => <div className="w-72"><ShowMore text="A title, a price, and a photo is enough to start selling. Add detail later when you are ready to launch your catalog to customers." limit={60} /></div>,
  "side-nav": () => <div className="w-56 rounded-lg bg-nav-surface p-2"><SideNav value="home" items={[{ value: "home", label: "Home", icon: <Home /> }, { value: "orders", label: "Orders", icon: <Inbox />, children: [{ value: "drafts", label: "Drafts" }] }, { value: "products", label: "Products", icon: <Tag /> }, { value: "customers", label: "Customers", icon: <Package /> }]} /></div>,
  "skeleton": () => <div className="flex w-56 flex-col gap-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/2" /></div>,
  "slider": () => <Slider label="Progress" defaultValue={65} />,
  "snippet": () => <Snippet value="bun add @polaris-ds/ui" />,
  "spinner": () => <Spinner />,
  "split-button": () => <SplitButton label="Save" actions={[{ label: "Save and duplicate" }, { label: "Save and publish" }]} />,
  "status-dot": () => <div className="flex flex-wrap items-center gap-4"><StatusDot tone="active">Active</StatusDot><StatusDot tone="neutral">Draft</StatusDot><StatusDot tone="locked">Selling locked</StatusDot><StatusDot tone="warning">Needs review</StatusDot></div>,
  "switch": () => <div className="flex items-center gap-6"><Switch label="Track quantity" defaultChecked /><Switch label="Out of stock sales" /></div>,
  "table": () => <Table columns={[{ key: "order", label: "Order" }, { key: "date", label: "Date" }, { key: "status", label: "Payment status" }, { key: "total", label: "Total", align: "right" }]} rows={[{ id: "1003", cells: ["#1003", "Dec 31, 2026", <Badge key="s" tone="success">Paid</Badge>, "Rp 349.000"] }, { id: "1002", cells: ["#1002", "Dec 30, 2026", <Badge key="s" tone="caution">Pending</Badge>, "Rp 189.000"] }]} className="w-full max-w-2xl overflow-hidden rounded-lg border border-border-secondary" />,
  "tabs": () => <Tabs items={[{ value: "all", label: "All", content: <p className="text-body-md text-content-secondary">All products (3)</p> }, { value: "active", label: "Active", content: <p className="text-body-md text-content-secondary">Active products (2)</p> }, { value: "drafts", label: "Drafts", content: <p className="text-body-md text-content-secondary">Draft products (1)</p> }]} />,
  "terminal": () => <Terminal lines={[{ prompt: "$", text: "bun run dev" }, { text: "ready — http://localhost:3000" }]} />,
  "text-with-copy-button": () => <TextWithCopyButton label="Store domain" value="akhm2z-0k.myshopify.com" />,
  "textarea": () => <div className="w-72"><Textarea label="Description" placeholder="Add a product description" /></div>,
  "theme-scope": () => <ThemeScope mode="dark" className="rounded-md p-4 text-body-md">Dark scope: buttons and text flip tokens.</ThemeScope>,
  "theme-script": () => <p className="text-body-md text-content-secondary">Rendered once in <Code>&lt;head&gt;</Code> — applies the saved theme before paint.</p>,
  "theme-switcher": () => <ThemeSwitcher />,
  "thumbnail": () => <div className="flex items-end gap-2"><Thumbnail alt="Linen shirt" size="sm" /><Thumbnail alt="Linen shirt" /><Thumbnail alt="Linen shirt" size="lg" /></div>,
  "toast": () => <Button onClick={() => toast.success("Product saved", { description: "Published to Online Store" })}>Show toast</Button>,
  "toaster": () => <p className="text-body-md text-content-secondary">Mounted once in the root layout — trigger it from a <Code>toast()</Code> call.</p>,
  "toggle": () => <div className="flex items-center gap-1"><Toggle aria-label="Bold" defaultPressed><Bold className="size-4" /></Toggle><Toggle aria-label="Italic"><Italic className="size-4" /></Toggle><Toggle aria-label="Sort"><ArrowUpDown className="size-4" /></Toggle></div>,
  "tooltip": () => <Tooltip content="Copy to clipboard"><Button iconBefore={<Copy className="size-3.5" />}>Copy</Button></Tooltip>,
};

export { ThemeScript, Toaster };
