#!/usr/bin/env node
// A stand-in for gh and glab in tests: it takes the subcommands and flags generation.mjs publish and drift use,
// keeps the issues in $FAKE_TRACKER_DIR/issues.json and logs each call to calls.log. Any other flag fails,
// so a script that calls the real CLIs wrongly fails here too. Usage: fake-tracker.mjs gh|glab <args...>
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const dir = process.env.FAKE_TRACKER_DIR;
const [tool, ...argv] = process.argv.slice(2);
appendFileSync(join(dir, "calls.log"), `${[tool, ...argv].join(" ")}\n`);
const file = join(dir, "issues.json");
const state = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { issues: [] };
const save = () => writeFileSync(file, JSON.stringify(state, null, 2));
const fail = (msg) => {
  process.stderr.write(`${tool}: ${msg}\n`);
  process.exit(1);
};

// The flags each command takes; true marks a flag without a value. Every write must name --repo.
const FLAGS = {
  "gh label create": { "--repo": 0, "--description": 0, "--force": true },
  "gh issue create": { "--repo": 0, "--title": 0, "--label": 0, "--parent": 0, "--blocked-by": 0, "--body-file": 0 },
  "gh api": { "--paginate": true, "--slurp": true },
  "glab issue create": { "--repo": 0, "--title": 0, "--label": 0, "--linked-issues": 0, "--link-type": 0, "--yes": true, "--description-file": 0 },
  "glab work-items create": { "--repo": 0, "--type": 0, "--title": 0, "--parent": 0, "--description-file": 0, "--output": 0, "--jq": 0 },
  "glab issue update": { "--repo": 0, "--label": 0 },
  "glab issue note": { "--repo": 0, "--message": 0 },
  "glab api": { "--paginate": true, "--output": 0 },
};
const words = argv[0] === "api" ? 1 : 2;
const key = [tool, ...argv.slice(0, words)].join(" ");
const known = FLAGS[key] ?? fail(`unknown command: ${key}`);
const flags = {};
const pos = [];
for (let i = words; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith("--")) pos.push(a);
  else if (!(a in known)) fail(`unknown flag ${a} for ${key}`);
  else if (known[a] === true) flags[a] = true;
  else flags[a] = argv[++i] ?? fail(`${a} needs a value`);
}
const repo = "--repo" in known ? (flags["--repo"] ?? fail(`${key} without --repo would use the repo of the current folder`)) : null;
const stdin = () => (flags["--body-file"] === "-" || flags["--description-file"] === "-" ? readFileSync(0, "utf8") : fail("body not from stdin"));
const num = (s) => Number(s) || fail(`not an issue number: ${s}`);
const list = (s) => (s ? s.split(",").map((x) => num(x.trim())) : []);
const issue = (n) => state.issues.find((i) => i.number === num(n) && i.repo === repo) ?? fail(`no issue #${n} in ${repo}`);
const create = (more) => {
  const it = { number: state.issues.length + 1, repo, title: flags["--title"] ?? fail("no --title"), body: stdin().replace(/\n$/, ""), labels: [], parent: null, blockedBy: [], linked: [], notes: [], type: "issue", state: "open", ...more };
  for (const n of [it.parent, ...it.blockedBy, ...it.linked].filter(Boolean)) issue(n);
  state.issues.push(it);
  save();
  return it;
};
const labels = () => (flags["--label"] ? flags["--label"].split(",") : []);
const url = (it) => (tool === "gh" ? `https://github.com/${repo}/issues/${it.number}` : `https://gitlab.example/${repo}/-/issues/${it.number}`);
// The issues of one repo, read back. Issues from before the repo was recorded count as the repo's.
const inRepo = (r) => state.issues.filter((i) => (i.repo ?? r) === r);

switch (key) {
  case "gh label create":
    break;
  case "gh issue create":
    console.log(url(create({ labels: labels(), parent: flags["--parent"] ? num(flags["--parent"]) : null, blockedBy: list(flags["--blocked-by"]) })));
    break;
  case "glab issue create":
    if (flags["--linked-issues"] && flags["--link-type"] !== "relates_to") fail("link type");
    console.log(`Creating issue in ${repo}\n${url(create({ labels: labels(), linked: list(flags["--linked-issues"]) }))}`);
    break;
  case "glab work-items create": {
    if (flags["--type"] !== "task" || flags["--output"] !== "json" || flags["--jq"] !== ".iid") fail("expected --type task --output json --jq .iid");
    console.log(create({ type: "task", parent: num(flags["--parent"]) }).number);
    break;
  }
  case "glab issue update":
    issue(pos[0]).labels.push(...labels());
    save();
    break;
  case "glab issue note":
    issue(pos[0]).notes.push(flags["--message"]);
    save();
    break;
  case "gh api": {
    // GitHub's REST list, pages of 100, with --slurp: one outer array of pages.
    const m = /^repos\/([^/]+\/[^/?]+)\/issues\?state=all&per_page=100$/.exec(pos[0] ?? "");
    if (!m || !flags["--paginate"] || !flags["--slurp"]) fail("expected repos/<owner>/<name>/issues?state=all&per_page=100 --paginate --slurp");
    const rows = inRepo(m[1]).map(({ number, title, body }) => ({ number, title, body }));
    const pages = [];
    for (let i = 0; i < rows.length; i += 100) pages.push(rows.slice(i, i + 100));
    console.log(JSON.stringify(pages.length ? pages : [[]]));
    break;
  }
  case "glab api": {
    const m = /^projects\/([^/?]+)\/issues\?per_page=100$/.exec(pos[0] ?? "");
    if (!m || !flags["--paginate"] || flags["--output"] !== "ndjson") fail("expected projects/<url-encoded path>/issues?per_page=100 --paginate --output ndjson");
    for (const i of inRepo(decodeURIComponent(m[1]))) console.log(JSON.stringify({ iid: i.number, title: i.title, description: i.body.replace(/\n/g, "\r\n") }));
    break;
  }
}
