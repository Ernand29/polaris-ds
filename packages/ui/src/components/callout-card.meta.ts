import type { ComponentMeta } from "./meta.types";

export const calloutcardMeta = {
  component: "CalloutCard",
  whenNotToUse: [
    {
      when: "Urgent errors",
      why: "Use ErrorCard or Banner; CalloutCard is for onboarding prompts.",
      instead: "<ErrorCard>",
    },
  ],
  aliases: ["promo card", "onboarding card"],
  example: "<CalloutCard title=\"Choose your store design\" action={{ label: \"Choose theme\" }}>Start with a free theme.</CalloutCard>",
} satisfies ComponentMeta;
