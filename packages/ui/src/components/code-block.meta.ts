import type { ComponentMeta } from "./meta.types";

export const codeblockMeta = {
  component: "CodeBlock",
  whenNotToUse: [
    {
      when: "A single short token",
      why: "Use Code inline.",
      instead: "<Code>",
    },
  ],
  aliases: ["code sample", "pre"],
  example: "<CodeBlock code=\"query { shop { name } }\" language=\"graphql\" />",
} satisfies ComponentMeta;
