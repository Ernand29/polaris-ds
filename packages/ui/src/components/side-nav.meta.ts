import type { ComponentMeta } from "./meta.types";

export const sidenavMeta = {
  component: "SideNav",
  whenNotToUse: [
    {
      when: "Settings sub-navigation",
      why: "Use SettingsLayout; SideNav is the dark primary admin rail.",
      instead: "<SettingsLayout>",
    },
  ],
  aliases: ["sidebar", "app nav"],
  example: "<SideNav value=\"home\" items={[{ value: \"home\", label: \"Home\" }]} />",
} satisfies ComponentMeta;
