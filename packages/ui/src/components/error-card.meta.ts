import type { ComponentMeta } from "./meta.types";

export const errorcardMeta = {
  component: "ErrorCard",
  whenNotToUse: [
    {
      when: "Field validation",
      why: "Use ErrorMessage on the field.",
      instead: "<ErrorMessage>",
    },
  ],
  aliases: ["failure state"],
  example: "<ErrorCard title=\"We couldn\u2019t load payouts\">Check your connection and try again.</ErrorCard>",
} satisfies ComponentMeta;
