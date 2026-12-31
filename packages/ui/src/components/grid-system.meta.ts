import type { ComponentMeta } from "./meta.types";

export const gridsystemMeta = {
  component: "GridSystem",
  whenNotToUse: [
    {
      when: "Two items that should sit inline",
      why: "Use flex with a gap; the grid adds breakpoints.",
      instead: "flex",
    },
  ],
  aliases: ["layout grid", "columns"],
  example: "<GridSystem columns={3}>\u2026</GridSystem>",
} satisfies ComponentMeta;
