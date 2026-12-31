import type { ComponentMeta } from "./meta.types";

export const codeMeta = {
  component: "Code",
  whenNotToUse: [
    {
      when: "Multi-line samples",
      why: "Use CodeBlock.",
      instead: "<CodeBlock>",
    },
  ],
  aliases: ["inline code"],
  example: "<Code>write_products</Code>",
} satisfies ComponentMeta;
