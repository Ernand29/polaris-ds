import type { ComponentMeta } from "./meta.types";

export const sheetMeta = {
  component: "Sheet",
  whenNotToUse: [
    {
      when: "Long multi-section editing",
      why: "Use Drawer; a Sheet is for compact tasks and mobile filters.",
      instead: "<Drawer>",
    },
  ],
  aliases: ["side panel", "flyout"],
  example: "<Sheet open={open} onOpenChange={setOpen} title=\"Filters\">\u2026</Sheet>",
  motion: ["drawer", "backdrop"],
} satisfies ComponentMeta;
