import type { ComponentMeta } from "./meta.types";

export const polarisiconMeta = {
  component: "PolarisIcon",
  whenNotToUse: [
    {
      when: "Arbitrary UI icons",
      why: "Use lucide-react icons; PolarisIcon is the Shopify bag glyph only.",
      instead: "lucide-react icon",
    },
  ],
  aliases: ["shopify icon", "bag glyph"],
  example: "<PolarisIcon size={24} label=\"Shopify\" />",
} satisfies ComponentMeta;
