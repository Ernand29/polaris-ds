"use client";
import * as React from "react";
import {
  ArrowRight, ArrowUpDown, Bold, ChevronRight, Copy, Home, Inbox, Italic, Package, Plus, Tag, Underline,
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

const Row = ({ children }: { children: React.ReactNode }) => <div className="flex flex-wrap items-center gap-2">{children}</div>;
const Stack = ({ children }: { children: React.ReactNode }) => <div className="flex w-full flex-col gap-4">{children}</div>;

function ModalDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack>
      <Row>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <span className="text-body-sm text-content-tertiary">Default · title + description + footer</span>
      </Row>
      <Modal open={open} onOpenChange={setOpen} title="Add variant" description="Variants let customers pick size or colour." footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => setOpen(false)}>Add variant</Button></>}>
        <Input label="Variant title" defaultValue="Linen shirt — Blue / M" />
      </Modal>
    </Stack>
  );
}
function DestructiveDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack>
      <Row>
        <Button variant="critical" onClick={() => setOpen(true)}>Delete product</Button>
        <span className="text-body-sm text-content-tertiary">Irreversible action</span>
      </Row>
      <DestructiveActionModal open={open} onOpenChange={setOpen} title="Delete this product?">Linen shirt and its variants will be removed from all sales channels.</DestructiveActionModal>
    </Stack>
  );
}
function SheetDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack>
      <Row>
        <Button onClick={() => setOpen(true)}>Open sheet</Button>
        <span className="text-body-sm text-content-tertiary">Right-anchored panel</span>
      </Row>
      <Sheet open={open} onOpenChange={setOpen} title="Filters" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Clear</Button><Button variant="primary" onClick={() => setOpen(false)}>Apply</Button></>}>
        <Select label="Status" options={[{ value: "active", label: "Active" }, { value: "draft", label: "Draft" }]} />
      </Sheet>
    </Stack>
  );
}
function DrawerDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack>
      <Row>
        <Button onClick={() => setOpen(true)}>Edit variant</Button>
        <span className="text-body-sm text-content-tertiary">Editor drawer with back</span>
      </Row>
      <Drawer open={open} onOpenChange={setOpen} title="Linen shirt — Blue / M" subtitle="Variant details" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => setOpen(false)}>Save</Button></>}>
        <Input label="Price" defaultValue="Rp 149.000" />
      </Drawer>
    </Stack>
  );
}
function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack>
      <Row>
        <Button onClick={() => setOpen(true)}>Open search</Button>
        <span className="text-body-sm text-content-tertiary">⌘K command menu</span>
      </Row>
      <CommandMenu open={open} onOpenChange={setOpen} items={[{ id: "orders", label: "Orders", group: "Pages" }, { id: "products", label: "Products", group: "Pages" }, { id: "customers", label: "Customers", group: "Pages" }]} placeholder="Find anything in My Store" />
    </Stack>
  );
}

const badgeTones = [
  ["neutral", "Neutral"], ["success", "Paid"], ["info", "Info"], ["warning", "Pending"],
  ["critical", "Failed"], ["caution", "On hold"], ["ai", "AI"], ["accent", "New"],
] as const;

export const demos: Record<string, React.ComponentType> = {
  "address-input": () => (
    <Stack>
      <AddressInput legend="Store address" defaultValue={{ city: "Jakarta" }} />
      <AddressInput legend="Warehouse (empty)" />
    </Stack>
  ),
  "avatar": () => (
    <Stack>
      <Row><Avatar name="Ernando Taufiq" /><Avatar name="My Store" /><Avatar name="Ayu Lestari" /><Avatar name="Budi Santoso" /></Row>
      <Row><Avatar name="Ernando Taufiq" size="sm" /><Avatar name="My Store" size="md" /><Avatar name="Ayu Lestari" size="lg" /></Row>
    </Stack>
  ),
  "avatar-group": () => (
    <Stack>
      <AvatarGroup people={[{ name: "Ernando Taufiq" }, { name: "My Store" }, { name: "Ayu Lestari" }, { name: "Budi Santoso" }]} />
      <AvatarGroup people={[{ name: "Ernando Taufiq" }, { name: "My Store" }]} />
    </Stack>
  ),
  "badge": () => (
    <Stack>
      <Row>{badgeTones.map(([tone, label]) => <Badge key={tone} tone={tone}>{label}</Badge>)}</Row>
      <Row>{badgeTones.map(([tone, label]) => <Badge key={tone} tone={tone} size="md">{label}</Badge>)}</Row>
    </Stack>
  ),
  "banner": () => (
    <Stack>
      <Banner tone="info" title="Trial ends in 3 days">Subscribe to keep selling after your trial.</Banner>
      <Banner tone="success" title="Published">Your product is live on Online Store.</Banner>
      <Banner tone="warning" title="Selling locked" action={<Button variant="secondary" size="sm">Unlock</Button>}>Unlock for Rp 18,000 to start selling.</Banner>
      <Banner tone="critical" title="We couldn’t save your changes" onDismiss={() => {}}>Check your connection and try again.</Banner>
    </Stack>
  ),
  "breadcrumbs": () => (
    <Stack>
      <Breadcrumbs items={[{ label: "Products", href: "#" }, { label: "Add product" }]} />
      <Breadcrumbs items={[{ label: "Settings", href: "#" }, { label: "Payments", href: "#" }, { label: "Providers" }]} />
    </Stack>
  ),
  "button": () => (
    <Stack>
      <Row><Button variant="primary">Add product</Button><Button variant="secondary">Choose theme</Button><Button variant="tertiary">Cancel</Button><Button variant="critical">Delete</Button></Row>
      <Row><Button variant="secondary" size="sm">Small</Button><Button variant="secondary" size="md">Medium</Button><Button variant="secondary" size="lg">Large</Button></Row>
      <Row><Button variant="primary" loading>Saving</Button><Button variant="primary" disabled>Unavailable</Button><Button variant="secondary" iconBefore={<Plus className="size-3.5" />}>Add product</Button><Button variant="secondary" iconAfter={<ArrowRight className="size-3.5" />}>Next</Button></Row>
    </Stack>
  ),
  "button-group": () => (
    <Stack>
      <ButtonGroup><ButtonGroupItem active>All</ButtonGroupItem><ButtonGroupItem>Active</ButtonGroupItem><ButtonGroupItem>Drafts</ButtonGroupItem></ButtonGroup>
      <ButtonGroup><ButtonGroupItem active>Day</ButtonGroupItem><ButtonGroupItem>Week</ButtonGroupItem><ButtonGroupItem>Month</ButtonGroupItem></ButtonGroup>
    </Stack>
  ),
  "calendar": () => (
    <Stack>
      <Calendar month="December 2026" selected="2026-12-18" />
      <Calendar month="January 2027" />
    </Stack>
  ),
  "callout-card": () => (
    <Stack>
      <CalloutCard title="Choose your store design" action={{ label: "Choose theme" }} illustration={<div className="flex h-full items-center justify-center text-heading-lg text-content-tertiary">Aa</div>}>Start with a free theme. You can refine it once you’re selling.</CalloutCard>
      <CalloutCard title="Set up payments">Choose a payment provider to let customers pay by card or digital wallet.</CalloutCard>
    </Stack>
  ),
  "card": () => (
    <Stack>
      <Card title="Business details" subtitle="Store entity used for taxes and payments"><div className="px-4 pb-4 text-body-md text-content-secondary">My Store - entity · Indonesia</div></Card>
      <Card radius="xl"><div className="p-4 text-body-md text-content-secondary">Plain card · radius xl</div></Card>
      <Card title="Store contact" actions={<Button variant="tertiary" size="sm">Edit</Button>}><div className="px-4 pb-4 text-body-md text-content-secondary">ernando.taufiq29@gmail.com</div></Card>
    </Stack>
  ),
  "checkbox": () => (
    <Stack>
      <Checkbox label="Charge tax" defaultChecked />
      <Checkbox label="Track quantity" />
      <Checkbox label="Select all" indeterminate />
      <Checkbox label="Automatic tax" help="Rates are calculated from your store address." />
      <Checkbox label="Sell when out of stock" disabled />
      <Checkbox label="Published" disabled defaultChecked />
    </Stack>
  ),
  "choicebox": () => (
    <Stack>
      <Choicebox name="channel-a" options={[{ value: "online", title: "Online Store", description: "Sell on your branded website" }, { value: "pos", title: "Point of Sale", description: "Sell in person with Shopify POS" }]} />
      <Choicebox name="channel-b" options={[{ value: "a", title: "Automatic" }, { value: "b", title: "Manual" }]} />
    </Stack>
  ),
  "clearable-input": () => (
    <Stack>
      <ClearableInput label="Tag" defaultValue="Summer" />
      <ClearableInput label="Tag (empty)" placeholder="Add tag" />
    </Stack>
  ),
  "code": () => (
    <Stack>
      <p className="text-body-md text-content-secondary">Requires the <Code>write_products</Code> scope.</p>
      <p className="text-body-md text-content-secondary">Order GID: <Code>gid://shopify/Order/1003</Code></p>
    </Stack>
  ),
  "code-block": () => (
    <Stack>
      <CodeBlock language="graphql" code={"query {\n  shop {\n    name\n    currencyCode\n  }\n}"} />
      <CodeBlock language="json" code={'{\n  "id": 1003,\n  "status": "paid"\n}'} />
    </Stack>
  ),
  "collapse": () => (
    <Stack>
      <Collapse title="Add options like size and color" defaultOpen><Input label="Option name" placeholder="Size" /></Collapse>
      <Collapse title="Product organization"><p className="text-body-md text-content-secondary">Category, type and vendor live here.</p></Collapse>
    </Stack>
  ),
  "combobox": () => (
    <Stack>
      <Combobox label="Vendor" options={[{ value: "linen", label: "Linen Co." }, { value: "oak", label: "Oak Studio" }, { value: "nusantara", label: "Nusantara Goods" }]} />
      <Combobox label="Product type" placeholder="Search types" options={[{ value: "shirt", label: "Shirt" }, { value: "bag", label: "Bag" }]} help="Type to filter the list." />
    </Stack>
  ),
  "command-menu": CommandDemo,
  "context-menu": () => (
    <Stack>
      <ContextMenu items={[{ label: "Copy order ID" }, { label: "Archive order" }, { label: "Cancel order", danger: true }]}>
        <div className="rounded-md border border-dashed border-border bg-surface-subtle px-4 py-3 text-body-md text-content-secondary">Right-click this row</div>
      </ContextMenu>
    </Stack>
  ),
  "copy-button": () => (
    <Stack>
      <Row><CopyButton value="akhm2z-0k.myshopify.com" /><CopyButton value="https://github.com/Ernand29/polaris-ds" label="Copy URL" /></Row>
    </Stack>
  ),
  "description": () => (
    <Stack>
      <DescriptionList items={[{ term: "Plan", value: "Trial" }, { term: "Currency", value: "IDR (Rp)" }, { term: "Orders", value: "0" }]} />
      <DescriptionList items={[{ term: "Category", value: "Select" }, { term: "Type", value: "None" }, { term: "Vendor", value: "None" }, { term: "Theme template", value: "Default product" }]} />
    </Stack>
  ),
  "destructive-action-modal": DestructiveDemo,
  "destructive-confirmation-input": () => (
    <Stack>
      <DestructiveConfirmationInput confirmText="my-store" />
      <DestructiveConfirmationInput confirmText="delete-products" actionLabel="Delete products" />
    </Stack>
  ),
  "dots-menu": () => (
    <Stack>
      <Row><DotsMenu items={[{ label: "Edit" }, { label: "Duplicate" }, { label: "Archive" }, { label: "Delete", danger: true }]} /><span className="text-body-sm text-content-tertiary">Row actions</span></Row>
      <Row><DotsMenu items={[{ label: "View" }, { label: "Export", disabled: true }]} /></Row>
    </Stack>
  ),
  "drawer": DrawerDemo,
  "empty-state": () => (
    <Stack>
      <div className="w-full rounded-lg border border-border-secondary">
        <EmptyState title="Your orders will show here" action={<Button variant="primary">Subscribe for Rp 18,000</Button>}>To get orders and accept payments from customers, you need to subscribe.</EmptyState>
      </div>
      <div className="w-full rounded-lg border border-border-secondary">
        <EmptyState title="No products match this view" secondaryAction={<Button variant="secondary" size="sm">Clear filters</Button>}>Try removing a filter or search term.</EmptyState>
      </div>
    </Stack>
  ),
  "entity": () => (
    <Stack>
      <Entity icon={<Package className="size-4" />} title="My Store" subtitle="akhm2z-0k.myshopify.com" action={<ChevronRight className="size-4 text-icon-secondary" />} />
      <Entity icon={<Tag className="size-4" />} title="Linen shirt" subtitle="Active · 24 in stock · Rp 149.000" />
    </Stack>
  ),
  "error-card": () => (
    <Stack>
      <ErrorCard title="We couldn’t load payouts">Check your connection and try again.</ErrorCard>
      <ErrorCard title="App unavailable" action="Retry">The app did not respond in time.</ErrorCard>
    </Stack>
  ),
  "error-message": () => (
    <Stack>
      <ErrorMessage>SKU must be unique</ErrorMessage>
      <ErrorMessage>Enter a price higher than 0</ErrorMessage>
    </Stack>
  ),
  "feedback": () => (
    <Stack>
      <Feedback state="loading">Saving…</Feedback>
      <Feedback state="success">Product saved</Feedback>
      <Feedback state="error">Couldn’t save changes</Feedback>
    </Stack>
  ),
  "fieldset": () => (
    <Stack>
      <Fieldset legend="Store defaults" description="Applies to new orders"><Input label="Prefix" defaultValue="#" /><Input label="Suffix" placeholder="Optional" /></Fieldset>
      <Fieldset legend="Dimensions"><Input label="Length" placeholder="0.0" /></Fieldset>
    </Stack>
  ),
  "file-tree": () => (
    <Stack>
      <FileTree nodes={[{ name: "templates", children: [{ name: "theme.liquid" }, { name: "product.json" }] }, { name: "config", children: [{ name: "settings_schema.json" }] }]} selected="templates/theme.liquid" />
    </Stack>
  ),
  "filter-params": () => (
    <Stack>
      <FilterParams filters={[{ key: "status", label: "Status: Paid" }, { key: "date", label: "Date: Last 30 days" }]} onAdd={() => {}} onClear={() => {}} />
      <FilterParams filters={[{ key: "channel", label: "Channel: Online Store" }]} onAdd={() => {}} />
    </Stack>
  ),
  "gauge": () => (
    <Stack>
      <Row><Gauge value={12} label="Build minutes" /><Gauge value={56} label="Bandwidth" /><Gauge value={92} label="Edge requests" /><Gauge value={0} label="Nothing used" /></Row>
    </Stack>
  ),
  "grid-system": () => (
    <Stack>
      <GridSystem columns={3} gap="sm">{[1, 2, 3].map((n) => <div key={n} className="rounded-md bg-surface-subtle p-3 text-body-md text-content-secondary">Tile {n}</div>)}</GridSystem>
      <GridSystem columns={4} gap="sm">{[1, 2, 3, 4].map((n) => <div key={n} className="rounded-md bg-surface-subtle p-3 text-body-md text-content-secondary">{n}</div>)}</GridSystem>
    </Stack>
  ),
  "input": () => (
    <Stack>
      <Input label="Product title" defaultValue="Linen shirt" help="Shown on the product page" />
      <Input label="SKU" defaultValue="ABC-123" error="SKU must be unique" />
      <Input label="Price" placeholder="0.00" prefix="Rp" />
      <Input label="Compare-at price" placeholder="0.00" suffix="IDR" />
      <Input label="Barcode" defaultValue="Unavailable" disabled />
      <Row><Input aria-label="Small" inputSize="sm" placeholder="Small" /><Input aria-label="Large" inputSize="lg" placeholder="Large" /></Row>
    </Stack>
  ),
  "json-view": () => (
    <Stack>
      <JsonView data={{ id: 1001, status: "paid", total: "Rp 349.000" }} />
      <JsonView data={{ metafield: { namespace: "custom", key: "fabric", value: "linen" } }} />
    </Stack>
  ),
  "keyboard-input": () => (
    <Stack>
      <Row><KeyboardInput>⌘K</KeyboardInput><KeyboardInput>Ctrl K</KeyboardInput><KeyboardInput>Enter</KeyboardInput><KeyboardInput>Esc</KeyboardInput><KeyboardInput>⇧↑</KeyboardInput></Row>
      <p className="flex items-center gap-2 text-body-md text-content-secondary">Open search <KeyboardInput>⌘K</KeyboardInput></p>
    </Stack>
  ),
  "label": () => (
    <Stack>
      <Row><Label htmlFor="demo-price">Price</Label><Label htmlFor="demo-sku">SKU</Label></Row>
      <div className="flex flex-col gap-1.5"><Label htmlFor="demo-title">Product title</Label><Input id="demo-title" placeholder="Add product title" /></div>
    </Stack>
  ),
  "load-more-button": () => (
    <Stack>
      <div className="w-full overflow-hidden rounded-md border border-border-secondary"><LoadMoreButton /></div>
      <div className="w-full overflow-hidden rounded-md border border-border-secondary"><LoadMoreButton loading /></div>
    </Stack>
  ),
  "loading-dots": () => (
    <Stack>
      <Row><LoadingDots /><span className="text-body-md text-content-secondary">Sidekick is thinking…</span></Row>
      <LoadingDots label="Importing products" />
    </Stack>
  ),
  "menu": () => (
    <Stack>
      <Row><ActionMenu trigger={<Button>More actions</Button>} items={[{ label: "Duplicate" }, { label: "Export" }, { label: "Archive", disabled: true }, { label: "Delete", danger: true }]} /><span className="text-body-sm text-content-tertiary">Action menu</span></Row>
    </Stack>
  ),
  "middle-truncate": () => (
    <Stack>
      <MiddleTruncate text="gid://shopify/Product/1234567890123" />
      <MiddleTruncate text="gid://shopify/Order/9876543210987" max={24} />
      <MiddleTruncate text="short-id" />
    </Stack>
  ),
  "modal": ModalDemo,
  "multi-select": () => (
    <Stack>
      <MultiSelect label="Collections" options={["Summer", "New arrivals", "Sale", "Essentials"]} defaultValue={["Summer", "Essentials"]} />
      <MultiSelect label="Tags (empty)" options={["linen", "cotton", "sale"]} placeholder="Add tag" />
    </Stack>
  ),
  "note": () => (
    <Stack>
      <Note tone="info">Preview themes are created for every theme you upload that is not published.</Note>
      <Note tone="success" label="Published:">Linen shirt is live on Online Store.</Note>
      <Note tone="warning" size="small">This product uses a theme template that reaches end of life on April 30.</Note>
      <Note tone="critical" action={<Button variant="secondary" size="sm">Upgrade</Button>}>You have used 100% of your Fast Data Transfer for this billing cycle.</Note>
      <Note tone="info" size="large">Speed Insights is collecting data for the first 24 hours.</Note>
      <Note tone="info" label="Note:" onDismiss={() => {}}>Analytics is disabled for this store.</Note>
    </Stack>
  ),
  "page-header": () => (
    <Stack>
      <div className="w-full rounded-lg border border-border-secondary bg-surface-card px-2"><PageHeader icon={<Inbox className="size-4" />} title="Orders" actions={<Button size="sm">Export</Button>} /></div>
      <div className="w-full rounded-lg border border-border-secondary bg-surface-card px-2"><PageHeader icon={<Tag className="size-4" />} title="Products" subtitle="24 products · 2 drafts" /></div>
    </Stack>
  ),
  "pagination": () => (
    <Stack>
      <Pagination page={1} totalPages={3} />
      <Pagination page={4} totalPages={9} />
      <Pagination page={1} totalPages={1} />
    </Stack>
  ),
  "pie-gauge": () => (
    <Stack>
      <Row><PieGauge value={0} label="Empty" /><PieGauge value={40} label="Profile completeness" /><PieGauge value={100} label="Complete" /></Row>
      <Row><PieGauge value={65} size={40} label="Small" /><PieGauge value={65} size={72} label="Large" /></Row>
      <Row><PieGauge value={68} tone="highlight" label="Highlight" /><PieGauge value={100} tone="success" label="Success" /><PieGauge value={92} tone="critical" label="Critical" /></Row>
    </Stack>
  ),
  "polaris-icon": () => (
    <Stack>
      <Row><PolarisIcon size={16} label="Shopify" /><PolarisIcon size={24} label="Shopify" /><PolarisIcon size={32} label="Shopify" /><PolarisIcon size={40} label="Shopify" /></Row>
    </Stack>
  ),
  "popover": () => (
    <Stack>
      <Row><Popover trigger={<Button>Columns</Button>} title="Visible columns" actions={[{ label: "Apply" }]}>Choose which columns appear in the table.</Popover><span className="text-body-sm text-content-tertiary">Anchored panel</span></Row>
    </Stack>
  ),
  "progress": () => (
    <Stack>
      <Progress value={0} label="Nothing used yet" />
      <Progress value={42} label="Bandwidth used" />
      <Progress value={68} label="Import progress" showLabel />
      <Progress value={68} tone="highlight" label="Highlight" showLabel />
      <Progress value={100} tone="success" label="Complete" showLabel />
      <Progress value={92} tone="critical" label="Over limit" showLabel />
    </Stack>
  ),
  "radio": () => (
    <Stack>
      <RadioGroup name="processing" legend="Order processing" options={[{ value: "paid", label: "After an order has been paid" }, { value: "fulfilled", label: "After an order has been fulfilled and paid", description: "Recommended when you fulfill with multiple locations." }, { value: "never", label: "Never", disabled: true }]} />
    </Stack>
  ),
  "relative-time": () => (
    <Stack>
      <Row><RelativeTime date="2026-12-31T16:25:00Z" now="2026-12-31T16:30:00Z" /><RelativeTime date="2026-12-31T13:30:00Z" now="2026-12-31T16:30:00Z" /><RelativeTime date="2026-12-29T16:30:00Z" now="2026-12-31T16:30:00Z" /><RelativeTime date="2026-12-31T16:30:00Z" now="2026-12-31T16:30:00Z" /></Row>
    </Stack>
  ),
  "scroller": () => (
    <Stack>
      <Scroller maxHeight={150} className="w-full"><div className="flex flex-col">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <div key={n} className="border-b border-border-secondary px-3 py-2 text-body-md last:border-b-0">Order #{1000 + n}</div>)}</div></Scroller>
    </Stack>
  ),
  "search-input": () => (
    <Stack>
      <SearchInput placeholder="Search and filter results" shortcut="Ctrl K" />
      <SearchInput placeholder="Search settings" defaultValue="payouts" />
    </Stack>
  ),
  "select": () => (
    <Stack>
      <Select label="Unit system" defaultValue="metric" options={[{ value: "metric", label: "Metric system" }, { value: "imperial", label: "Imperial system" }]} />
      <Select label="Order status" placeholder="Select status" options={[{ value: "paid", label: "Paid" }, { value: "pending", label: "Pending" }]} />
      <Select label="Barcode" disabled options={[{ value: "", label: "Unavailable" }]} />
      <Select label="Region" error="Choose a region to continue" placeholder="Select region" options={[{ value: "id", label: "Indonesia" }]} />
    </Stack>
  ),
  "separator": () => (
    <Stack>
      <div className="flex w-56 flex-col gap-2 text-body-md text-content-secondary"><span>Orders</span><Separator /><span>Products</span></div>
      <div className="flex h-6 items-center gap-3 text-body-md text-content-secondary"><span>Preview</span><Separator orientation="vertical" /><span>Copy link</span><Separator orientation="vertical" /><span>More</span></div>
    </Stack>
  ),
  "settings-layout": () => (
    <div className="w-full">
      <SettingsLayout value="general" items={[{ value: "general", label: "General" }, { value: "plan", label: "Plan" }, { value: "billing", label: "Billing" }, { value: "payments", label: "Payments" }]}>
        <h3 className="text-display-sm">My Store</h3><p className="mt-1 text-body-md text-content-secondary">Manage your store’s general settings.</p>
      </SettingsLayout>
    </div>
  ),
  "sheet": SheetDemo,
  "shopify-logo": () => (
    <Stack>
      <Row><ShopifyLogo /><ShopifyLogo size={32} /></Row>
      <Row><ShopifyLogo label="My Store" size={20} /></Row>
    </Stack>
  ),
  "shopify-wordmark": () => (
    <Stack>
      <Row><ShopifyWordmark className="text-heading-lg" /><ShopifyWordmark className="text-display-sm" /><ShopifyWordmark className="text-display-md" /></Row>
    </Stack>
  ),
  "show-more": () => (
    <Stack>
      <ShowMore text="A title, a price, and a photo is enough to start selling. Add detail later when you are ready to launch your catalog to customers." limit={60} />
      <ShowMore text="Short copy stays as is." limit={60} />
    </Stack>
  ),
  "side-nav": () => (
    <Stack>
      <div className="w-full max-w-56 rounded-lg bg-nav-surface p-2">
        <SideNav value="home" items={[{ value: "home", label: "Home", icon: <Home /> }, { value: "orders", label: "Orders", icon: <Inbox />, children: [{ value: "drafts", label: "Drafts" }] }, { value: "products", label: "Products", icon: <Tag /> }, { value: "customers", label: "Customers", icon: <Package /> }]} />
      </div>
      <div className="w-full max-w-56 rounded-lg bg-nav-surface p-2">
        <SideNav value="products" items={[{ value: "home", label: "Home", icon: <Home /> }, { value: "products", label: "Products", icon: <Tag />, children: [{ value: "collections", label: "Collections" }, { value: "inventory", label: "Inventory" }] }]} />
      </div>
    </Stack>
  ),
  "skeleton": () => (
    <Stack>
      <div className="flex w-full flex-col gap-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/2" /></div>
      <div className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex flex-1 flex-col gap-2"><Skeleton className="h-3.5 w-1/2" /><Skeleton className="h-3 w-3/4" /></div></div>
    </Stack>
  ),
  "slider": () => (
    <Stack>
      <Slider label="Progress" defaultValue={65} />
      <Slider label="Discount" defaultValue={15} min={0} max={50} step={5} />
    </Stack>
  ),
  "snippet": () => (
    <Stack>
      <Snippet value="bun add @polaris-ds/ui" />
      <Snippet value="bun run ds:theme" prompt="›" />
    </Stack>
  ),
  "spinner": () => (
    <Stack>
      <Row><Spinner size={12} /><Spinner size={16} /><Spinner size={24} /><span className="text-body-md text-content-secondary">Loading…</span></Row>
    </Stack>
  ),
  "split-button": () => (
    <Stack>
      <Row><SplitButton label="Save" actions={[{ label: "Save and duplicate" }, { label: "Save and publish" }]} /><SplitButton label="Export" variant="secondary" actions={[{ label: "Export as CSV" }]} /></Row>
    </Stack>
  ),
  "status-dot": () => (
    <Stack>
      <Row><StatusDot tone="active">Active</StatusDot><StatusDot tone="neutral">Draft</StatusDot><StatusDot tone="locked">Selling locked</StatusDot><StatusDot tone="warning">Needs review</StatusDot><StatusDot tone="info">Scheduled</StatusDot></Row>
    </Stack>
  ),
  "switch": () => (
    <Stack>
      <Switch label="Track quantity" defaultChecked />
      <Switch label="Sell when out of stock" />
      <Switch label="Automatic tax (disabled)" disabled />
      <Switch label="Disabled and on" defaultChecked disabled />
    </Stack>
  ),
  "table": () => (
    <Stack>
      <Table
        columns={[{ key: "order", label: "Order" }, { key: "date", label: "Date" }, { key: "status", label: "Payment status" }, { key: "total", label: "Total", align: "right" }]}
        rows={[
          { id: "1003", cells: ["#1003", "Dec 31, 2026", <Badge key="s" tone="success">Paid</Badge>, "Rp 349.000"] },
          { id: "1002", cells: ["#1002", "Dec 30, 2026", <Badge key="s" tone="caution">Pending</Badge>, "Rp 189.000"] },
          { id: "1001", cells: ["#1001", "Dec 29, 2026", <Badge key="s" tone="neutral">Refunded</Badge>, "Rp 129.000"] },
        ]}
        className="w-full overflow-hidden rounded-lg border border-border-secondary"
      />
      <Table columns={[{ key: "order", label: "Order" }]} rows={[]} empty="No orders match this filter" className="w-full overflow-hidden rounded-lg border border-border-secondary" />
    </Stack>
  ),
  "tabs": () => (
    <Stack>
      <Tabs items={[{ value: "all", label: "All", content: <p className="text-body-md text-content-secondary">All products (3)</p> }, { value: "active", label: "Active", content: <p className="text-body-md text-content-secondary">Active products (2)</p> }, { value: "drafts", label: "Drafts", content: <p className="text-body-md text-content-secondary">Draft products (1)</p> }]} />
      <Tabs variant="underline" items={[{ value: "general", label: "General", content: <p className="text-body-md text-content-secondary">General settings</p> }, { value: "plan", label: "Plan", content: <p className="text-body-md text-content-secondary">Plan & billing</p> }]} />
    </Stack>
  ),
  "terminal": () => (
    <Stack>
      <Terminal lines={[{ prompt: "$", text: "bun run dev" }, { text: "ready — http://localhost:3000" }]} />
      <Terminal title="ds:validate" lines={[{ prompt: "$", text: "bun run ds:validate" }, { text: "✔ theme in sync · 85 components" }]} />
    </Stack>
  ),
  "text-with-copy-button": () => (
    <Stack>
      <TextWithCopyButton label="Store domain" value="akhm2z-0k.myshopify.com" />
      <TextWithCopyButton value="gid://shopify/Order/1003" />
    </Stack>
  ),
  "textarea": () => (
    <Stack>
      <Textarea label="Description" placeholder="Add a product description" />
      <Textarea label="Description" defaultValue="Soft linen shirt with a relaxed fit." rows={4} />
      <Textarea label="Internal note" error="Note can’t be empty" placeholder="Add a note" />
      <Textarea label="Locked field" defaultValue="Disabled" disabled />
    </Stack>
  ),
  "theme-scope": () => (
    <Stack>
      <ThemeScope mode="light" className="rounded-md border border-border-secondary p-3 text-body-md">Light scope: buttons and text use light tokens.</ThemeScope>
      <ThemeScope mode="dark" className="rounded-md p-3 text-body-md">Dark scope: buttons and text flip tokens.</ThemeScope>
    </Stack>
  ),
  "theme-script": () => (
    <Stack>
      <p className="text-body-md text-content-secondary">Rendered once in <Code>&lt;head&gt;</Code> — applies the saved theme (light / dark / system) before paint.</p>
    </Stack>
  ),
  "theme-switcher": () => (
    <Stack>
      <Row><ThemeSwitcher /><ThemeSwitcher size="sm" /><span className="text-body-sm text-content-tertiary">md · sm</span></Row>
    </Stack>
  ),
  "thumbnail": () => (
    <Stack>
      <Row><Thumbnail alt="Linen shirt" size="sm" /><Thumbnail alt="Linen shirt" size="md" /><Thumbnail alt="Linen shirt" size="lg" /><span className="text-body-sm text-content-tertiary">sm · md · lg</span></Row>
    </Stack>
  ),
  "toast": () => (
    <Stack>
      <Row>
        <Button variant="secondary" onClick={() => toast("Product saved", { description: "Published to Online Store" })}>Default</Button>
        <Button variant="secondary" onClick={() => toast.success("Product saved", { description: "Published to Online Store" })}>Success</Button>
        <Button variant="secondary" onClick={() => toast.error("Couldn’t publish product", { description: "Check your connection", action: { label: "Retry", onClick: () => toast("Retrying…") } })}>Error + action</Button>
      </Row>
    </Stack>
  ),
  "toaster": () => (
    <Stack>
      <p className="text-body-md text-content-secondary">Mounted once in the root layout — trigger it from a <Code>toast()</Code> call.</p>
    </Stack>
  ),
  "toggle": () => (
    <Stack>
      <Row><Toggle aria-label="Bold" defaultPressed><Bold className="size-4" /></Toggle><Toggle aria-label="Italic"><Italic className="size-4" /></Toggle><Toggle aria-label="Underline"><Underline className="size-4" /></Toggle><Toggle aria-label="Sort"><ArrowUpDown className="size-4" /></Toggle></Row>
      <Row><Toggle aria-label="Bold pressed" pressed><Bold className="size-4" /></Toggle><Toggle aria-label="Disabled" disabled><Italic className="size-4" /></Toggle></Row>
    </Stack>
  ),
  "tooltip": () => (
    <Stack>
      <Row>
        <Tooltip content="Top tooltip" side="top"><Button>Top</Button></Tooltip>
        <Tooltip content="Bottom tooltip" side="bottom"><Button>Bottom</Button></Tooltip>
        <Tooltip content="Left tooltip" side="left"><Button>Left</Button></Tooltip>
        <Tooltip content="Right tooltip" side="right"><Button iconBefore={<Copy className="size-3.5" />}>Copy</Button></Tooltip>
      </Row>
    </Stack>
  ),
};

export { ThemeScript, Toaster };
