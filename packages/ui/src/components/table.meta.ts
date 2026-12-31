import type { ComponentMeta } from "./meta.types";

export const tableMeta = {
  component: "Table",
  whenNotToUse: [
    {
      when: "Card-like records with rich media",
      why: "Use a resource list (Entity rows); tables are for scannable columns.",
      instead: "<Entity>",
    },
  ],
  aliases: ["IndexTable", "data table", "index table"],
  example: "<Table columns={[{ key: \"order\", label: \"Order\" }]} rows={[{ id: \"1001\", cells: [\"#1001\"] }]} />",
} satisfies ComponentMeta;
