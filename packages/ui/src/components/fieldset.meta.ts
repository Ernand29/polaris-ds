import type { ComponentMeta } from "./meta.types";

export const fieldsetMeta = {
  component: "Fieldset",
  whenNotToUse: [
    {
      when: "A single field",
      why: "Input already renders its label; a fieldset adds noise.",
      instead: "<Input>",
    },
  ],
  aliases: ["form group"],
  example: "<Fieldset legend=\"Store defaults\" description=\"Applies to new orders\"><Input label=\"Prefix\" /></Fieldset>",
} satisfies ComponentMeta;
