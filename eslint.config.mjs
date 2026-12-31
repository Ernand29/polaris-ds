import { plugin as shadcn } from "@shadcn/lint";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { settings: { react: { version: "19" }, next: { rootDir: "apps/docs" } } },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { shadcn },
    settings: {
      shadcn: {
        ui: "@polaris-ds/ui/components",
        themeImports: ["^@polaris-ds/ui/"],
        note: "See packages/ui/DESIGN.md and the component's .meta.ts for what to use instead.",
      },
    },
    rules: {
      "shadcn/no-raw-colors": "error",
      "shadcn/no-arbitrary-values": "error",
      "shadcn/no-restyle": ["error", { allow: ["layout", "text-color"], deny: [] }],
    },
  },
  { files: ["packages/ui/src/components/**", "apps/docs/src/app/_showcase/**"], rules: { "shadcn/no-restyle": "off", "shadcn/no-arbitrary-values": "off", "shadcn/no-raw-colors": "off" } },
  { files: ["apps/docs/src/app/patterns/**"], rules: { "shadcn/no-restyle": "off", "shadcn/no-arbitrary-values": "off" } },
  globalIgnores([".next/**", "out/**", "build/**", "**/next-env.d.ts", "**/.next/**", "apps/docs/.next/**"]),
]);
