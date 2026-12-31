import type { ComponentMeta } from "./meta.types";

export const radioMeta = {
  component: "RadioGroup",
  whenNotToUse: [
    {
      when: "Multiple selections",
      why: "Use Checkbox or MultiSelect; radios are exclusive.",
      instead: "<Checkbox>",
    },
  ],
  aliases: ["radio buttons", "option list"],
  example: "<RadioGroup name=\"processing\" legend=\"Order processing\" options={[{ value: \"paid\", label: \"After payment\" }]} />",
} satisfies ComponentMeta;
