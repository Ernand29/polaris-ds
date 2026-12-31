import type { ComponentMeta } from "./meta.types";

export const addressinputMeta = {
  component: "AddressInput",
  whenNotToUse: [
    {
      when: "A billing address that must match shipping",
      why: "Use a checkbox to reuse the shipping address before showing a second AddressInput.",
      instead: "<Checkbox>",
    },
  ],
  aliases: ["address form"],
  example: "<AddressInput legend=\"Store address\" defaultValue={{ city: \"Jakarta\" }} />",
} satisfies ComponentMeta;
