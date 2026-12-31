import type { ComponentMeta } from "./meta.types";

export const settingslayoutMeta = {
  component: "SettingsLayout",
  whenNotToUse: [
    {
      when: "A marketing page",
      why: "There is no navigation rail there; compose the page yourself.",
      instead: "plain layout",
    },
  ],
  aliases: ["settings shell"],
  example: "<SettingsLayout value=\"general\" items={[{ value: \"general\", label: \"General\" }]}>\u2026</SettingsLayout>",
} satisfies ComponentMeta;
