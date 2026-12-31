import type { ComponentMeta } from "./meta.types";

export const avatarMeta = {
  component: "Avatar",
  whenNotToUse: [
    {
      when: "A full entity row",
      why: "Use Entity with avatar, title and subtitle together.",
      instead: "<Entity>",
    },
  ],
  aliases: ["initials", "profile image"],
  example: "<Avatar name=\"Ernando Taufiq\" />",
} satisfies ComponentMeta;
