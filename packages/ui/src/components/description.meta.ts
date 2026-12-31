import type { ComponentMeta } from "./meta.types";

export const descriptionMeta = {
  component: "DescriptionList",
  whenNotToUse: [
    {
      when: "Editable values",
      why: "Use Input or Select inside a field row; DescriptionList is read-only.",
      instead: "<Input>",
    },
  ],
  aliases: ["definition list", "key value"],
  example: "<DescriptionList items={[{ term: \"Plan\", value: \"Trial\" }]} />",
} satisfies ComponentMeta;
