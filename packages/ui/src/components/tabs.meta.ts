import type { ComponentMeta } from "./meta.types";

export const tabsMeta = {
  component: "Tabs",
  whenNotToUse: [
    {
      when: "Page-level navigation between routes",
      why: "Use SideNav or Breadcrumbs; tabs are for views inside one page.",
      instead: "<SideNav>",
    },
    {
      when: "A single toggle",
      why: "Use Toggle or ButtonGroupItem.",
      instead: "<Toggle>",
    },
  ],
  aliases: ["segmented control"],
  example: "<Tabs items={[{ value: \"all\", label: \"All\" }, { value: \"active\", label: \"Active\" }]} />",
  motion: ["tabs"],
} satisfies ComponentMeta;
