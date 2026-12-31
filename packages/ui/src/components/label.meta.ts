import type { ComponentMeta } from "./meta.types";

export const labelMeta = {
  component: "Label",
  whenNotToUse: [
    {
      when: "Group captions in a fieldset",
      why: "Use Fieldset legend.",
      instead: "<Fieldset>",
    },
  ],
  aliases: ["field label"],
  example: "<Label htmlFor=\"price\">Price</Label>",
} satisfies ComponentMeta;
