import type { ComponentMeta } from "./meta.types";

export const clearableinputMeta = {
  component: "ClearableInput",
  whenNotToUse: [
    {
      when: "Required fields that must never be emptied",
      why: "Clearing would bypass validation; use Input with a reset action.",
      instead: "<Input>",
    },
  ],
  aliases: ["reset field"],
  example: "<ClearableInput label=\"Tag\" defaultValue=\"Summer\" />",
  motion: ["field-focus"],
} satisfies ComponentMeta;
