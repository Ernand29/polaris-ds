import type { ComponentMeta } from "./meta.types";

export const snippetMeta = {
  component: "Snippet",
  whenNotToUse: [
    {
      when: "Multi-line commands",
      why: "Use Terminal or CodeBlock.",
      instead: "<Terminal>",
    },
  ],
  aliases: ["command line"],
  example: "<Snippet value=\"bun add @polaris-ds/ui\" />",
} satisfies ComponentMeta;
