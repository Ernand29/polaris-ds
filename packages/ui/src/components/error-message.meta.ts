import type { ComponentMeta } from "./meta.types";

export const errormessageMeta = {
  component: "ErrorMessage",
  whenNotToUse: [
    {
      when: "A success or hint message",
      why: "Use help text on the field or a Note.",
      instead: "<Note>",
    },
  ],
  aliases: ["validation error"],
  example: "<ErrorMessage>SKU must be unique</ErrorMessage>",
} satisfies ComponentMeta;
