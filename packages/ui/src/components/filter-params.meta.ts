import type { ComponentMeta } from "./meta.types";

export const filterParamsMeta = {
  component: "FilterParams",
  whenNotToUse: [
    {
      when: "A single filter input",
      why: "A SearchInput or Select already shows its value; chips would duplicate it.",
      instead: "<SearchInput>",
    },
  ],
  aliases: ["filter chips", "active filters", "query params"],
  example: "<FilterParams filters={[{ key: \"status\", label: \"Status: Paid\" }]} onRemove={remove} onClear={clear} />",
} satisfies ComponentMeta;
