import type { ComponentMeta } from "./meta.types";

export const shopifylogoMeta = {
  component: "ShopifyLogo",
  whenNotToUse: [
    {
      when: "Every row of a list",
      why: "The logo is brand chrome; list rows use thumbnails or icons.",
      instead: "<Thumbnail>",
    },
  ],
  aliases: ["brand mark", "logo"],
  example: "<ShopifyLogo />",
} satisfies ComponentMeta;
