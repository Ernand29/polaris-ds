import type { ComponentMeta } from "./meta.types";

export const selectMeta = {
  component: "Select",
  whenNotToUse: [
    {
      when: "More than about 10 options with type-ahead",
      why: "Use Combobox so merchants can filter the list.",
      instead: "<Combobox>",
    },
    {
      when: "Multiple choices",
      why: "Use MultiSelect for chips.",
      instead: "<MultiSelect>",
    },
  ],
  aliases: ["dropdown", "picker"],
  example: "<Select label=\"Unit system\" options={[{ value: \"metric\", label: \"Metric system\" }]} />",
  motion: ["field-focus"],
} satisfies ComponentMeta;
