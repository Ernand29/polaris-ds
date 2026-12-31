import type { ComponentMeta } from "./meta.types";

export const buttongroupMeta = {
  component: "ButtonGroup",
  whenNotToUse: [
    {
      when: "Navigating between pages",
      why: "Tabs change views; a button group runs actions or toggles modes.",
      instead: "<Tabs>",
    },
  ],
  aliases: ["segmented toggle"],
  example: "<ButtonGroup><ButtonGroupItem active>All</ButtonGroupItem><ButtonGroupItem>Active</ButtonGroupItem></ButtonGroup>",
  motion: ["button-press"],
} satisfies ComponentMeta;
