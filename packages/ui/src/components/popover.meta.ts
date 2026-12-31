import type { ComponentMeta } from "./meta.types";

export const popoverMeta = {
  component: "Popover",
  whenNotToUse: [
    {
      when: "Blocking flows",
      why: "Use Modal so focus is trapped.",
      instead: "<Modal>",
    },
  ],
  aliases: ["floating panel", "flyout"],
  example: "<Popover trigger={<Button>Columns</Button>} title=\"Visible columns\">\u2026</Popover>",
  motion: ["popup"],
} satisfies ComponentMeta;
