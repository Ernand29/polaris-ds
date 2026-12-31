import type { ComponentMeta } from "./meta.types";

export const menuMeta = {
  component: "ActionMenu",
  whenNotToUse: [
    {
      when: "Navigation between pages",
      why: "Use SideNav or Tabs; menus hold actions.",
      instead: "<SideNav>",
    },
    {
      when: "More than about 8 items with search",
      why: "Use CommandMenu.",
      instead: "<CommandMenu>",
    },
  ],
  aliases: ["dropdown menu", "ActionMenu", "MenuList"],
  example: "<ActionMenu trigger={<Button>More</Button>} items={[{ label: \"Duplicate\" }]} />",
  motion: ["popup"],
} satisfies ComponentMeta;
