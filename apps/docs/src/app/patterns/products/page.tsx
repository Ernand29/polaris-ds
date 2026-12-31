import { Eye, Plus, Search, SlidersHorizontal, ArrowUpDown, Tag, Download } from "lucide-react";
import { AdminShell } from "../_components/admin-shell";
import { Card } from "@polaris-ds/ui/components/card";
import { PageHeader } from "@polaris-ds/ui/components/page-header";
import { Tabs } from "@polaris-ds/ui/components/tabs";
import { Button } from "@polaris-ds/ui/components/button";
import { EmptyState } from "@polaris-ds/ui/components/empty-state";
import { Table } from "@polaris-ds/ui/components/table";
import { Badge } from "@polaris-ds/ui/components/badge";
import { Thumbnail } from "@polaris-ds/ui/components/thumbnail";

const columns = [
  { key: "product", label: "Product" },
  { key: "status", label: "Status" },
  { key: "inventory", label: "Inventory", align: "right" as const },
  { key: "price", label: "Price", align: "right" as const },
];
const rows = [
  { id: "linen", cells: [<span key="p" className="flex items-center gap-3"><Thumbnail alt="Linen shirt" size="sm" /> Linen shirt</span>, <Badge key="s" tone="success">Active</Badge>, "24 in stock", "Rp 149.000"] },
  { id: "tote", cells: [<span key="p" className="flex items-center gap-3"><Thumbnail alt="Canvas tote" size="sm" /> Canvas tote</span>, <Badge key="s" tone="neutral">Draft</Badge>, "—", "Rp 89.000"] },
];

export default function ProductsPattern() {
  return (
    <AdminShell active="products">
      <PageHeader icon={<Tag className="size-4" />} title="Products" actions={<Button variant="secondary" size="sm" iconBefore={<Eye className="size-3.5" />}>View as</Button>} />
      <Card radius="lg" className="mt-3 overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border-secondary px-3 py-2">
          <Tabs items={[{ value: "all", label: "All" }, { value: "active", label: "Active" }, { value: "drafts", label: "Drafts" }]} />
          <Button variant="tertiary" size="sm" iconBefore={<Plus className="size-3.5" />}>Add view</Button>
          <div className="ml-auto flex items-center gap-2 text-icon-secondary">
            <Search className="size-4" /><SlidersHorizontal className="size-4" /><ArrowUpDown className="size-4" />
          </div>
        </div>
        <div className="px-4 py-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-display-sm text-content-primary">Add your products</h2>
              <p className="text-body-md text-content-secondary">Start by stocking your store with products your customers will love</p>
              <div className="mt-2 flex gap-2">
                <Button variant="primary" iconBefore={<Plus className="size-3.5" />}>Add product</Button>
                <Button variant="secondary" iconBefore={<Download className="size-3.5" />}>Import</Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["Linen", "Vase", "Tote", "Cap"].map((n) => <Thumbnail key={n} alt={n} size="lg" />)}
            </div>
          </div>
        </div>
        <div className="border-t border-border-secondary bg-surface-subtle px-4 py-5">
          <h3 className="text-heading-lg text-content-primary">Choose your first product</h3>
          <p className="mt-1 text-body-md text-content-secondary">Have dropshipping or print on demand products shipped directly from the supplier to your customer, and only pay for what you sell.</p>
          <div className="mt-3"><Button variant="secondary" size="sm">Get products</Button></div>
        </div>
      </Card>

      <div className="mt-6 flex flex-col gap-2">
        <h3 className="text-heading-lg text-content-primary">Demo index table</h3>
        <Card radius="lg" className="overflow-hidden">
          <Table columns={columns} rows={rows} />
        </Card>
      </div>
      <div className="mt-6"><EmptyState title="No products match this view" action={<Button variant="secondary" size="sm">Clear filters</Button>} /></div>
    </AdminShell>
  );
}
