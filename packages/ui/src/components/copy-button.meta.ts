import type { ComponentMeta } from "./meta.types";

export const copybuttonMeta = {
  component: "CopyButton",
  whenNotToUse: [
    {
      when: "Copying a whole object with formatting",
      why: "Use Snippet or TextWithCopyButton for values that need context.",
      instead: "<Snippet>",
    },
  ],
  aliases: ["clipboard"],
  example: "<CopyButton value=\"akhm2z-0k.myshopify.com\" />",
} satisfies ComponentMeta;
