import { PolarisIcon } from "./polaris-icon";
import { cn } from "../lib/utils";

/** Brand mark: the Shopify bag with an optional label for headers. */
export function ShopifyLogo({ size = 24, label = "Shopify", className }: { size?: number; label?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold text-content-primary", className)}>
      <PolarisIcon size={size} />
      <span>{label}</span>
    </span>
  );
}
