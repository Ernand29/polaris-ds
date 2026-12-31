import { ArrowLeft, Tag, Upload, Image as ImageIcon, Plus, Bold, Italic, Underline, Link as LinkIcon, List, Code } from "lucide-react";
import { AdminShell } from "../_components/admin-shell";
import { Breadcrumbs } from "@polaris-ds/ui/components/breadcrumbs";
import { Card } from "@polaris-ds/ui/components/card";
import { Input } from "@polaris-ds/ui/components/input";
import { Textarea } from "@polaris-ds/ui/components/textarea";
import { Collapse } from "@polaris-ds/ui/components/collapse";
import { Button } from "@polaris-ds/ui/components/button";
import { Toggle } from "@polaris-ds/ui/components/toggle";
import { StatusDot } from "@polaris-ds/ui/components/status-dot";
import { Badge } from "@polaris-ds/ui/components/badge";
import { DescriptionList } from "@polaris-ds/ui/components/description";
import { Separator } from "@polaris-ds/ui/components/separator";
import { Thumbnail } from "@polaris-ds/ui/components/thumbnail";

export default function AddProductPattern() {
  return (
    <AdminShell active="products">
      <div className="flex items-center gap-3">
        <Button variant="secondary" size="sm" className="size-8 px-0" aria-label="Back"><ArrowLeft className="size-4" /></Button>
        <Breadcrumbs items={[{ label: "Products", href: "/patterns/products" }, { label: "Add product" }]} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex h-[148px] flex-col items-center justify-center gap-3 rounded-xl bg-surface-subtle shadow-100">
            <div className="flex items-center gap-4">
              <Thumbnail alt="Product media" size="md" /><Thumbnail alt="Product media" size="md" />
              <button type="button" className="grid size-10 cursor-pointer place-items-center rounded-full border border-dashed border-border-tertiary bg-surface-card"><Plus className="size-4" /></button>
              <Thumbnail alt="Product media" size="md" /><Thumbnail alt="Product media" size="md" />
            </div>
            <span className="text-body-sm text-content-tertiary">Upload images, videos or 3D models</span>
          </div>

          <Input aria-label="Product title" placeholder="Add product title" className="border-0 shadow-none text-[24px] [&_input]:h-12 [&_input]:text-[24px] [&_input]:shadow-none" />

          <Card radius="xl" className="overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-border-secondary px-4 py-2.5 text-icon-secondary">
              <Button variant="tertiary" size="sm">Paragraph</Button>
              <Toggle aria-label="Bold"><Bold className="size-3.5" /></Toggle>
              <Toggle aria-label="Italic"><Italic className="size-3.5" /></Toggle>
              <Toggle aria-label="Underline"><Underline className="size-3.5" /></Toggle>
              <Separator orientation="vertical" className="mx-1 h-4" />
              <LinkIcon className="mx-1.5 size-4" /><ImageIcon className="mx-1.5 size-4" /><List className="mx-1.5 size-4" /><Code className="mx-1.5 size-4" />
            </div>
            <Textarea aria-label="Product description" placeholder="Add a product description" rows={5} className="border-0 shadow-none [&_textarea]:shadow-none" />
          </Card>

          <Collapse title="Add options like size and color" className="rounded-xl bg-surface-subtle px-4 py-2" />

          <Card radius="xl" className="p-4">
            <Input label="Price" placeholder="0.00" prefix="Rp" />
          </Card>
          <div className="flex items-center gap-2"><Button variant="primary">Save product</Button><Button variant="secondary">Cancel</Button></div>
        </div>

        <aside className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 text-body-md">
            <StatusDot tone="active">Active</StatusDot>
            <span className="text-content-secondary">All channels</span>
            <span className="text-content-secondary">No catalogs</span>
          </div>
          <Separator />
          <DescriptionList items={[{ term: "Category", value: "Select" }, { term: "Type", value: "None" }, { term: "Vendor", value: "None" }, { term: "Theme template", value: "Default product" }]} />
          <Separator />
          <div className="flex items-center justify-between text-label-md text-content-primary">Collections <Plus className="size-4 text-icon-secondary" /></div>
          <Separator />
          <div className="flex items-center justify-between text-label-md text-content-primary">Tags <Plus className="size-4 text-icon-secondary" /></div>
          <Separator />
          <div className="flex items-center gap-2"><Badge tone="success">Published</Badge><Badge tone="neutral">Online Store</Badge></div>
          <div className="flex items-center gap-2 text-body-sm text-content-secondary"><Upload className="size-3.5" /> Inventory tracked at Shop location</div>
          <div className="flex items-center gap-2 text-body-sm text-content-secondary"><Tag className="size-3.5" /> SKU LIN-001</div>
        </aside>
      </div>
    </AdminShell>
  );
}
