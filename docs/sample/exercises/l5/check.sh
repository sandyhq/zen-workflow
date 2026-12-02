#!/usr/bin/env bash
# L5: your skill exists at skills/<name>/SKILL.md and Pi lists it (a principle must be hidden from Pi).
# Run it from the root of your copy of tally: bash <zen>/docs/sample/exercises/l5/check.sh
set -u
fail() { echo "FAIL: $*"; exit 1; }
[ -f tally.mjs ] || fail "run this from the folder that holds tally.mjs"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
HAVE_PI=0; command -v pi >/dev/null && HAVE_PI=1
dir=$(ls -d skills/*/ 2>/dev/null | head -1)
[ -n "$dir" ] || fail "no skill found: expected skills/<name>/SKILL.md"
for d in skills/*/; do [ -f "$d/SKILL.md" ] || fail "$d has no SKILL.md"; done
HAVE_PI=$HAVE_PI SKILLS_DIR="$PWD/skills" node --input-type=module -e '
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.env.SKILLS_DIR;
const die = (m) => { console.log("FAIL: " + m); process.exit(1); };
const want = new Set(), hidden = new Set();
for (const d of readdirSync(dir)) {
  const text = readFileSync(join(dir, d, "SKILL.md"), "utf8");
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? die(d + "/SKILL.md has no frontmatter");
  const name = /^name:\s*"?([^"\n]+?)"?\s*$/m.exec(fm)?.[1];
  const desc = /^description:\s*(.+)$/m.exec(fm)?.[1]?.replace(/^"|"$/g, "").trim();
  if (name !== d) die(d + "/SKILL.md: name must equal the folder name (got " + name + ")");
  if (!desc || desc.length < 20) die(d + "/SKILL.md: description is missing or shorter than 20 characters");
  if (/^disable-model-invocation:\s*true\s*$/m.test(fm)) {
    if (!name.startsWith("principle-")) die(d + ": only a principle-* skill may set disable-model-invocation: true");
    hidden.add(name);
  } else want.add(name);
}
if (process.env.HAVE_PI !== "1") {
  console.log("ok: frontmatter of " + [...want, ...hidden].join(", ") + " is valid; the Pi listing was skipped because pi is not installed");
  process.exit(0);
}
let out;
try {
  out = execFileSync("pi", ["-p", "--mode", "json", "--model", "anthropic/claude-haiku-5-5", "-ne", "-ns", "--skill", dir, "reply ok"],
    { cwd: "/tmp", encoding: "utf8", timeout: 120000, maxBuffer: 1 << 26 });
} catch (e) { out = String(e.stdout || ""); }
const sys = out.split("\n").map((l) => { try { return JSON.parse(l); } catch { return null; } }).find((j) => j?.message?.role === "system");
if (!sys) die("pi printed no system message, so its skill list could not be read");
const listed = new Set([...(sys?.message?.sections?.skills || "").matchAll(/<name>([^<]+)<\/name>/g)].map((m) => m[1]));
for (const n of want) if (!listed.has(n)) die("Pi does not list " + n);
for (const n of hidden) if (listed.has(n)) die("Pi lists " + n + " but it sets disable-model-invocation");
console.log("ok: Pi lists " + [...want].join(", ") + (hidden.size ? "; hides " + [...hidden].join(", ") : ""));
' || exit 1
