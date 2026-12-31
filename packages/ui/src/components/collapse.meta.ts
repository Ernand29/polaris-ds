import type { ComponentMeta } from "./meta.types";

export const collapseMeta = {
  component: "Collapse",
  whenNotToUse: [
    {
      when: "Primary page sections",
      why: "Use Tabs or SettingsLayout; collapsing core content hides it.",
      instead: "<Tabs>",
    },
  ],
  aliases: ["accordion", "expander"],
  example: "<Collapse title=\"Add options like size and color\">\u2026</Collapse>",
} satisfies ComponentMeta;
