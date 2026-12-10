#!/usr/bin/env node
// Checks that every manifest names the same plugin and version, and that the skill stays opt-in.
// Usage: node scripts/manifests.mjs
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const json = (p) => JSON.parse(read(p));
const errors = [];
const expect = (ok, msg) => ok || errors.push(msg);

const NAME = "i-have-dyslexia";
const claude = json(".claude-plugin/plugin.json");
const codex = json(".codex-plugin/plugin.json");
const agy = json("plugin.json");
const gemini = json("gemini-extension.json");
const claudeMarket = json(".claude-plugin/marketplace.json");
const agentsMarket = json(".agents/plugins/marketplace.json");

for (const [file, m] of [["plugin.json", agy], [".claude-plugin/plugin.json", claude], [".codex-plugin/plugin.json", codex], ["gemini-extension.json", gemini]]) {
  expect(m.name === NAME, `${file}: name is ${m.name}, want ${NAME}`);
}
const versions = { "plugin.json": agy.version, ".claude-plugin": claude.version, ".codex-plugin": codex.version, "gemini-extension.json": gemini.version };
expect(new Set(Object.values(versions)).size === 1, `version differs: ${JSON.stringify(versions)}`);
expect(claudeMarket.plugins?.[0]?.name === NAME, ".claude-plugin/marketplace.json: plugins[0].name");
expect(agentsMarket.plugins?.[0]?.name === NAME, ".agents/plugins/marketplace.json: plugins[0].name");

// One icon for every host. The Claude directory reads .claude-plugin/icon.png.
// Antigravity leaves dot folders out of its bundle, so it and Codex use a copy in assets/.
const ICON = ".claude-plugin/icon.png";
const LOGO = "assets/icon.png";
const png = readFileSync(new URL(`../${ICON}`, import.meta.url));
const side = [png.readUInt32BE(16), png.readUInt32BE(20)];
expect(png.toString("latin1", 1, 4) === "PNG", `${ICON}: must be a PNG`);
expect(side[0] === side[1] && side[0] >= 512 && side[0] <= 2048, `${ICON}: square, 512 to 2048 px, got ${side.join("x")}`);
expect(png.length < 2 * 1024 * 1024, `${ICON}: under 2 MB`);
expect(png.equals(readFileSync(new URL(`../${LOGO}`, import.meta.url))), `${LOGO}: must be the same file as ${ICON}`);
expect(agy.logo === LOGO, `plugin.json: logo must be ${LOGO}`);
expect(codex.interface?.logo === `./${LOGO}`, `.codex-plugin/plugin.json: interface.logo must be ./${LOGO}`);

const skill = read(`skills/${NAME}/SKILL.md`);
const front = skill.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
expect(/^name: i-have-dyslexia$/m.test(front), "SKILL.md: name must match the folder");
expect(/^disable-model-invocation: true$/m.test(front), "SKILL.md: keep disable-model-invocation: true (opt-in)");
expect(/^description: '.*'$/m.test(front), "SKILL.md: quote the description");
expect(/allow_implicit_invocation: false/.test(read(`skills/${NAME}/agents/openai.yaml`)), "agents/openai.yaml: keep allow_implicit_invocation: false (opt-in)");

for (const f of ["README.md", "INSTALL.md", "AGENTS.md", `skills/${NAME}/SKILL.md`]) {
  expect(!read(f).includes("—"), `${f}: no em dashes`);
}

if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  process.exit(1);
}
console.log("manifests ok");
