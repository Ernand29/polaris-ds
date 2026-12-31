import type { ComponentMeta } from "./meta.types";

export const commandmenuMeta = {
  component: "CommandMenu",
  whenNotToUse: [
    {
      when: "Browsing navigation",
      why: "Use SideNav; CommandMenu is for search and quick jumps.",
      instead: "<SideNav>",
    },
  ],
  aliases: ["command palette", "search modal", "spotlight"],
  example: "<CommandMenu open={open} onOpenChange={setOpen} items={[{ id: \"orders\", label: \"Orders\" }]} />",
  motion: ["popup", "backdrop"],
} satisfies ComponentMeta;
