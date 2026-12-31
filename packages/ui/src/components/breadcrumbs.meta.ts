import type { ComponentMeta } from "./meta.types";

export const breadcrumbsMeta = {
  component: "Breadcrumbs",
  whenNotToUse: [
    {
      when: "Flat top-level pages",
      why: "There is no hierarchy to show; the page title is enough.",
      instead: "<PageHeader>",
    },
  ],
  aliases: ["path", "trail"],
  example: "<Breadcrumbs items={[{ label: \"Products\", href: \"#\" }, { label: \"Add product\" }]} />",
} satisfies ComponentMeta;
