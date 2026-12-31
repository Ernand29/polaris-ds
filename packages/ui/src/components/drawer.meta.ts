import type { ComponentMeta } from "./meta.types";

export const drawerMeta = {
  component: "Drawer",
  whenNotToUse: [
    {
      when: "A blocking confirmation",
      why: "Use Modal; drawers are for editing without losing context.",
      instead: "<Modal>",
    },
  ],
  aliases: ["side editor", "panel"],
  example: "<Drawer open={open} onOpenChange={setOpen} title=\"Edit variant\">\u2026</Drawer>",
  motion: ["drawer", "backdrop"],
} satisfies ComponentMeta;
