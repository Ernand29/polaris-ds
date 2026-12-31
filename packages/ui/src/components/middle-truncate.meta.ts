import type { ComponentMeta } from "./meta.types";

export const middletruncateMeta = {
  component: "MiddleTruncate",
  whenNotToUse: [
    {
      when: "Short identifiers",
      why: "Show the full string; truncation only helps past ~24 characters.",
      instead: "plain text",
    },
  ],
  aliases: ["ellipsis id"],
  example: "<MiddleTruncate text=\"gid://shopify/Product/1234567890123\" />",
} satisfies ComponentMeta;
