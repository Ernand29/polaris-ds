import { cn } from "../lib/utils";

/** Text-only wordmark for docs, empty states and marketing-adjacent surfaces. */
export function ShopifyWordmark({ className }: { className?: string }) {
  return <span className={cn("font-semibold tracking-[-0.03em] text-content-primary", className)}>Shopify</span>;
}
