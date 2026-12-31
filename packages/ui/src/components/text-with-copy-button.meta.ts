import type { ComponentMeta } from "./meta.types";

export const textwithcopybuttonMeta = {
  component: "TextWithCopyButton",
  whenNotToUse: [
    {
      when: "Editable values",
      why: "Use Input with a suffix action.",
      instead: "<Input>",
    },
  ],
  aliases: ["copyable text"],
  example: "<TextWithCopyButton value=\"akhm2z-0k.myshopify.com\" label=\"Domain\" />",
} satisfies ComponentMeta;
