import type { ComponentMeta } from "./meta.types";

export const terminalMeta = {
  component: "Terminal",
  whenNotToUse: [
    {
      when: "Static code the merchant copies",
      why: "Use CodeBlock with a copy button.",
      instead: "<CodeBlock>",
    },
  ],
  aliases: ["console", "cli output"],
  example: "<Terminal lines={[{ prompt: \"$\", text: \"bun run dev\" }]} />",
} satisfies ComponentMeta;
