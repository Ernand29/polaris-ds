// Design-system validator. Run: bun run ds:validate (or ds:ci in CI).
// 1. theme.generated.css / design-tokens.generated.ts match DESIGN.md
// 2. every component has a .meta.ts with whenNotToUse + example
// 3. every component is exported by the showcase registry
// 4. components and screens use roles, never raw hex colours
// 5. screens (apps/docs/src/app/patterns) are built from package components
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { UI_ROOT, THEME_PATH, TOKENS_PATH, expectedOutputs } from "./ds-theme";

const ROOT = join(UI_ROOT, "..", "..");
const COMPONENTS = join(UI_ROOT, "src", "components");
const DOCS = join(ROOT, "apps", "docs", "src", "app");
const errors: string[] = [];
const warnings: string[] = [];
const fail = (msg: string) => errors.push(msg);

// 1. generated files in sync
const { theme, tokens } = expectedOutputs();
for (const [path, content, label] of [[THEME_PATH, theme, "theme.generated.css"], [TOKENS_PATH, tokens, "design-tokens.generated.ts"]] as const) {
  if (!existsSync(path)) fail(`${label} is missing. Run bun run ds:theme`);
  else if (readFileSync(path, "utf8").replace(/\r\n/g, "\n") !== content) fail(`${label} is stale. Run bun run ds:theme`);
}

// 2. meta coverage
const files = readdirSync(COMPONENTS).filter((f) => f.endsWith(".tsx"));
const names = files.map((f) => f.replace(/\.tsx$/, ""));
for (const name of names) {
  const metaPath = join(COMPONENTS, `${name}.meta.ts`);
  if (!existsSync(metaPath)) { fail(`components/${name}.tsx has no ${name}.meta.ts`); continue; }
  const meta = readFileSync(metaPath, "utf8");
  if (!/component:\s*"/.test(meta)) fail(`${name}.meta.ts: missing component name`);
  if (!/whenNotToUse:\s*\[/.test(meta) || !/when:/.test(meta) || !/instead:/.test(meta)) fail(`${name}.meta.ts: needs at least one whenNotToUse entry`);
  if (!/example:\s*"/.test(meta)) fail(`${name}.meta.ts: missing example`);
}
for (const f of readdirSync(COMPONENTS).filter((f) => f.endsWith(".meta.ts"))) {
  const name = f.replace(/\.meta\.ts$/, "");
  if (!names.includes(name)) fail(`components/${f} has no matching ${name}.tsx`);
}

// 3. showcase registry covers every component
const registryPath = join(DOCS, "_showcase", "registry.ts");
if (!existsSync(registryPath)) fail("apps/docs/src/app/_showcase/registry.ts is missing");
else {
  const reg = readFileSync(registryPath, "utf8");
  for (const name of names) if (!reg.includes(`"${name}"`)) fail(`showcase registry misses component "${name}"`);
}

// 4. no raw hex colours in components or screens
const hex = /#[0-9a-fA-F]{3,8}\b/;
const walk = (dir: string): string[] =>
  existsSync(dir) ? readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; }) : [];
for (const f of [...files.map((f) => join(COMPONENTS, f)), ...walk(join(DOCS, "patterns")).filter((f) => /\.tsx?$/.test(f))]) {
  const src = readFileSync(f, "utf8").split("\n").filter((l) => !l.trim().startsWith("//"));
  src.forEach((line, i) => {
    if (hex.test(line)) fail(`${f.replace(ROOT + "/", "")}:${i + 1}: raw hex colour; use a role token (bg-surface-card, text-content-primary, ring-border…)`);
    if (/\b(?:bg|text|border|ring|fill|stroke)-\[#/.test(line)) fail(`${f.replace(ROOT + "/", "")}:${i + 1}: arbitrary colour value; use a role token`);
  });
}

// 5. screens compose package components
const patternsDir = join(DOCS, "patterns");
for (const f of walk(patternsDir).filter((f) => f.endsWith(".tsx"))) {
  const src = readFileSync(f, "utf8");
  if (!src.includes("@polaris-ds/ui/components/")) warnings.push(`${f.replace(ROOT + "/", "")}: imports no package components`);
  if (/\bbtn-|\bcard-|\binput-/.test(src)) fail(`${f.replace(ROOT + "/", "")}: bespoke component classes; use @polaris-ds/ui components`);
}

console.log(`ds-validate: ${names.length} components, ${names.filter((n) => existsSync(join(COMPONENTS, `${n}.meta.ts`))).length} meta files, ${walk(patternsDir).filter((f) => f.endsWith(".tsx")).length} screen files`);
for (const w of warnings) console.log(`warn  ${w}`);
if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  for (const e of errors) console.error(`  ✖ ${e}`);
  process.exit(1);
}
console.log("✔ theme in sync · meta complete · showcase covers every component · no raw colours in components or screens");
