import type { ComponentMeta } from "./meta.types";

export const shopifywordmarkMeta = {
  component: "ShopifyWordmark",
  whenNotToUse: [
    {
      when: "Where the full logo mark is expected",
      why: "Use ShopifyLogo in headers.",
      instead: "<ShopifyLogo>",
    },
  ],
  aliases: ["wordmark", "brand text"],
  example: "<ShopifyWordmark className=\"text-heading-lg\" />",
} satisfies ComponentMeta;
