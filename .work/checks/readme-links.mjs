// readme.sh helper: every README link resolves. A site link (https://<owner>.github.io<base>...) must sit under the
// base in docs/.vitepress/config.mts and name a docs page; a relative link must name a file. Both quick starts must be site links.
import { readFileSync, existsSync } from "node:fs";
const md = readFileSync("README.md", "utf8");
const base = /base:\s*["']([^"']+)["']/.exec(readFileSync("docs/.vitepress/config.mts", "utf8"))?.[1];
if (!base) { console.log("FAIL: no base in docs/.vitepress/config.mts"); process.exit(1); }
const links = [...md.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
const bad = [];
for (const l of links) {
  const site = /^https:\/\/[a-z0-9-]+\.github\.io(\/[^#?]*)/i.exec(l);
  if (site) {
    if (!site[1].startsWith(base)) { bad.push(l + " (site base is " + base + ")"); continue; }
    const p = site[1].slice(base.length).replace(/\/$/, "") || "index";
    if (![`docs/${p}.md`, `docs/${p}/index.md`].some(existsSync)) bad.push(l + " (no docs page)");
  } else if (!/^(https?:|mailto:|#)/.test(l) && !existsSync(l.split("#")[0])) bad.push(l + " (no such file)");
}
for (const q of ["quickstart/pi", "quickstart/claude-code"])
  if (!links.some((l) => /github\.io/.test(l) && l.replace(/\/$/, "").endsWith(q))) bad.push("no site link to " + q);
if (bad.length) { console.log("FAIL: README links: " + bad.join("; ")); process.exit(1); }
