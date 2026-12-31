import type { ComponentMeta } from "./meta.types";

export const entityMeta = {
  component: "Entity",
  whenNotToUse: [
    {
      when: "A table cell",
      why: "Use Table cells; Entity is for list rows and cards.",
      instead: "<Table>",
    },
  ],
  aliases: ["list row", "summary row"],
  example: "<Entity title=\"My Store\" subtitle=\"akhm2z-0k.myshopify.com\" action={<ChevronRight />} />",
} satisfies ComponentMeta;
