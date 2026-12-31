import type { ComponentMeta } from "./meta.types";

export const comboboxMeta = {
  component: "Combobox",
  whenNotToUse: [
    {
      when: "Few fixed options",
      why: "A Select is shorter and needs no filtering.",
      instead: "<Select>",
    },
  ],
  aliases: ["autocomplete", "typeahead"],
  example: "<Combobox label=\"Vendor\" options={[{ value: \"linen\", label: \"Linen Co.\" }]} />",
  motion: ["field-focus", "popup"],
} satisfies ComponentMeta;
