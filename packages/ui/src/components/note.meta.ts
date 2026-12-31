import type { ComponentMeta } from "./meta.types";

export const noteMeta = {
  component: "Note",
  whenNotToUse: [
    {
      when: "Blocking errors that need a next step",
      why: "Use Banner or ErrorCard with an action.",
      instead: "<Banner>",
    },
  ],
  aliases: ["hint", "inline info"],
  example: "<Note>Customers see this price in IDR.</Note>",
} satisfies ComponentMeta;
