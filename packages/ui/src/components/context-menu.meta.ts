import type { ComponentMeta } from "./meta.types";

export const contextmenuMeta = {
  component: "ContextMenu",
  whenNotToUse: [
    {
      when: "The only way to reach an action",
      why: "Also expose it in a visible button; right-click is undiscoverable.",
      instead: "<DotsMenu>",
    },
  ],
  aliases: ["right click menu"],
  example: "<ContextMenu items={[{ label: \"Duplicate\" }]}><div>Right-click me</div></ContextMenu>",
  motion: ["popup"],
} satisfies ComponentMeta;
