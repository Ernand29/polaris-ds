import type { ComponentMeta } from "./meta.types";

export const multiselectMeta = {
  component: "MultiSelect",
  whenNotToUse: [
    {
      when: "A single value",
      why: "Use Select or Combobox.",
      instead: "<Select>",
    },
  ],
  aliases: ["tag picker", "chips input"],
  example: "<MultiSelect label=\"Collections\" options={[\"Summer\", \"New arrivals\"]} />",
  motion: ["popup"],
} satisfies ComponentMeta;
