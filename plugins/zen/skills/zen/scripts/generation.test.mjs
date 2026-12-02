import { afterEach, expect, it } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { globToRegExp, parseGoal, scopeFence, stepFiles, storyLinks } from "./generation.mjs";
import { graphProblems, mirrorItems, parseRecord, recordText, sameText } from "./mirror.mjs";

const GEN = join(dirname(fileURLToPath(import.meta.url)), "generation.mjs");
const dirs = [];
afterEach(() => {
  while (dirs.length) rmSync(dirs.pop(), { recursive: true, force: true });
});

const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const put = (dir, path, text) => {
  mkdirSync(join(dir, path, ".."), { recursive: true });
  writeFileSync(join(dir, path), text);
};
const commit = (dir, msg) => {
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", msg);
};
const run = (dir, ...args) => {
  const r = spawnSync("node", [GEN, ...args], { cwd: dir, encoding: "utf8" });
  return { code: r.status, out: (r.stdout ?? "") + (r.stderr ?? "") };
};
const goal = ({ head = "", files = " — files: a.txt, docs/**", base = "main" } = {}) =>
  [
    "# t", "", "Branch: feat", "Base: " + base, head + "Review: yes", "",
    "## Done when", "", "1. ok — check: " + String.fromCharCode(96) + "true" + String.fromCharCode(96), "",
    "## Plan", "", "- [ ] 1. edit a — lead — Feature" + files, "",
  ].join("\n");

const newRepo = () => {
  const dir = mkdtempSync(join(tmpdir(), "generation-test-"));
  dirs.push(dir);
  git(dir, "init", "-q", "-b", "main");
  git(dir, "config", "user.email", "t@t");
  git(dir, "config", "user.name", "t");
  put(dir, "a.txt", "1\n");
  put(dir, "b.txt", "1\n");
  commit(dir, "base");
  return dir;
};

// A repo with a base commit on main, then a branch "feat" holding goal.md and the given changes.
function repo(goalText, changes) {
  const dir = newRepo();
  git(dir, "switch", "-q", "-c", "feat");
  put(dir, ".work/goal.md", goalText);
  for (const [path, text] of Object.entries(changes)) put(dir, path, text);
  commit(dir, "work");
  return dir;
}

it("reads Scope and Assurance header lines", () => {
  const g = parseGoal(goal({ head: "Scope: minimal\nAssurance: certain\n" }));
  expect([g.scope, g.assurance]).toEqual(["minimal", "certain"]);
  const none = parseGoal(goal());
  expect([none.scope, none.assurance]).toEqual([null, null]);
});

it("reads a step's files field up to the next dash or the line end", () => {
  expect(stepFiles("edit — lead — files: a.txt, docs/** — check: x")).toEqual(["a.txt", "docs/**"]);
  expect(stepFiles("edit — lead — files: plugins/zen/skills/zen-setup/**")).toEqual(["plugins/zen/skills/zen-setup/**"]);
  expect(stepFiles("edit — lead — Feature")).toEqual([]);
  expect(parseGoal(goal()).steps[0].files).toEqual(["a.txt", "docs/**"]);
});

it("matches globs: ** any depth, * one segment, plain path exact", () => {
  const m = (glob, path) => globToRegExp(glob).test(path);
  expect(m("docs/**", "docs/x/y.md")).toBe(true);
  expect(m("docs/**", "docsx/y.md")).toBe(false);
  expect(m("**/*.md", "a/b/c.md")).toBe(true);
  expect(m("**/*.md", "c.md")).toBe(true);
  expect(m("src/*.ts", "src/a.ts")).toBe(true);
  expect(m("src/*.ts", "src/x/a.ts")).toBe(false);
  expect(m("a.txt", "a.txt")).toBe(true);
  expect(m("a.txt", "aXtxt")).toBe(false);
  expect(m("a.txt", "dir/a.txt")).toBe(false);
});

it("the fence is off without patterns, passes when all files match, fails naming the rest", () => {
  expect(scopeFence([], ["z"])).toEqual({ state: "off", violations: [] });
  expect(scopeFence(["a.txt", "docs/**"], ["a.txt", "docs/x.md"])).toEqual({ state: "pass", violations: [] });
  expect(scopeFence(["a.txt"], ["a.txt", "b.txt", "c.txt"])).toEqual({ state: "fail", violations: ["b.txt", "c.txt"] });
  expect(scopeFence(["a.txt"], null, "why")).toEqual({ state: "fail", violations: [], reason: "why" });
});

it("status prints scope and assurance, or missing", () => {
  let r = run(repo(goal({ head: "Scope: minimal\nAssurance: certain\n" }), {}), "status");
  expect(r.out).toMatch(/^review: yes\nscope: minimal\nassurance: certain$/m);
  r = run(repo(goal(), {}), "status");
  expect(r.out).toContain("scope: missing");
  expect(r.out).toContain("assurance: missing");
});

it("fence exits 1 and names a file no step names", () => {
  const r = run(repo(goal(), { "a.txt": "2\n", "b.txt": "2\n", "docs/x/y.md": "y\n" }), "fence");
  expect(r.code).toBe(1);
  expect(r.out).toContain("scope fence: fail");
  expect(r.out).toContain("b.txt");
  expect(r.out).not.toContain("a.txt");
});

it("fence exits 0 when every changed file is named, ignoring .work/ and lineage/", () => {
  const r = run(repo(goal(), { "a.txt": "2\n", "docs/x/y.md": "y\n", "lineage/r.md": "r\n" }), "fence");
  expect(r.code).toBe(0);
  expect(r.out).toContain("scope fence: pass");
});

it("fence is off, and exits 0, when no step names files", () => {
  const r = run(repo(goal({ files: "" }), { "b.txt": "2\n" }), "fence");
  expect(r.code).toBe(0);
  expect(r.out).toContain("scope fence: off (no step names files)");
});

it("fence fails with a reason when the base does not resolve", () => {
  const r = run(repo(goal({ base: "nope" }), { "a.txt": "2\n" }), "fence");
  expect(r.code).toBe(1);
  expect(r.out).toContain("scope fence: fail");
  expect(r.out).toContain("nope");
});

it("fence uses origin/<Base> when the base is not a local branch", () => {
  const dir = repo(goal({ base: "up" }), { "a.txt": "2\n", "b.txt": "2\n" });
  git(dir, "update-ref", "refs/remotes/origin/up", "main");
  const r = run(dir, "fence");
  expect(r.code).toBe(1);
  expect(r.out).toContain("b.txt");
});

it("fence exits 2 without a goal and without patterns", () => {
  expect(run(newRepo(), "fence").code).toBe(2);
});

it("fence takes patterns and --base from the command line, with no goal.md", () => {
  const dir = newRepo();
  git(dir, "switch", "-q", "-c", "light");
  put(dir, "a.txt", "2\n");
  put(dir, "docs/x.md", "x\n");
  commit(dir, "work");
  let r = run(dir, "fence", "a.txt", "docs/**");
  expect([r.code, r.out]).toEqual([0, "scope fence: pass\n"]);
  r = run(dir, "fence", "a.txt");
  expect(r.code).toBe(1);
  expect(r.out).toContain("docs/x.md");
  r = run(dir, "fence", "--base", "main", "a.txt");
  expect(r.code).toBe(1);
  r = run(dir, "fence", "--base", "nope", "a.txt");
  expect(r.code).toBe(1);
  expect(r.out).toContain("nope");
  expect(run(dir, "fence", "--bogus").code).toBe(2);
});

it("fence patterns replace the goal's files fields", () => {
  const dir = repo(goal(), { "a.txt": "2\n", "b.txt": "2\n" });
  expect(run(dir, "fence").code).toBe(1);
  expect(run(dir, "fence", "a.txt", "b.txt").code).toBe(0);
});

it("check exits 1 on a violation, names it, and writes it into evidence.md", () => {
  const dir = repo(goal(), { "a.txt": "2\n", "b.txt": "2\n" });
  const r = run(dir, "check");
  expect(r.code).toBe(1);
  expect(r.out).toContain("promise 1: pass");
  expect(r.out).toContain("scope fence: fail");
  expect(r.out).toContain("b.txt");
  const ev = readFileSync(join(dir, ".work", "evidence.md"), "utf8");
  expect(ev).toContain("scope fence: fail");
  expect(ev).toContain("b.txt");
});

it("check exits 0 when the fence passes or is off", () => {
  expect(run(repo(goal(), { "a.txt": "2\n" }), "check").code).toBe(0);
  const off = run(repo(goal({ files: "" }), { "b.txt": "2\n" }), "check");
  expect(off.code).toBe(0);
  expect(off.out).toContain("scope fence: off (no step names files)");
});

const leveled = (files) => goal({ head: "Scope: minimal\nAssurance: certain\n", files });
const receipt = (dir, kind = "proposal") => {
  const sha = git(dir, "rev-parse", "--short", "HEAD").trim();
  const path = join(dir, ".work/goal.md");
  writeFileSync(path, readFileSync(path, "utf8") + `\n## Receipts\n\n- yes to the ${kind} at ${sha}: OK\n`);
  commit(dir, "receipt");
  return sha;
};

it("a fence fail in evidence.md makes status say evidence failed and next not result", () => {
  const g = leveled(" — files: a.txt").replace("- [ ] 1.", "- [x] 1.");
  const dir = repo(g, {});
  receipt(dir);
  put(dir, "a.txt", "2\n");
  put(dir, "extra.txt", "x\n");
  commit(dir, "work");
  expect(run(dir, "check").code).toBe(1);
  const r = run(dir, "status");
  expect(r.out).toMatch(/^evidence: failed$/m);
  expect(r.out).toMatch(/^next: check$/m);
  put(dir, "extra.txt", "y\n");
  git(dir, "rm", "-q", "--cached", "extra.txt");
  git(dir, "commit", "-q", "-m", "drop");
  const ok = run(dir, "check");
  expect(ok.code).toBe(0);
  expect(run(dir, "status").out).toMatch(/^evidence: pass$/m);
});

it("the fence reads files: from the plan at the proposal receipt, and says which commit", () => {
  const dir = repo(leveled(" — files: a.txt"), {});
  const sha = receipt(dir);
  put(dir, ".work/goal.md", readFileSync(join(dir, ".work/goal.md"), "utf8").replace("files: a.txt", "files: a.txt, extra.txt"));
  put(dir, "a.txt", "2\n");
  put(dir, "extra.txt", "x\n");
  commit(dir, "widen");
  const r = run(dir, "fence");
  expect(r.code).toBe(1);
  expect(r.out).toContain("extra.txt");
  expect(r.out).toContain(`plan: goal.md at ${sha} (proposal receipt)`);
});

it("a change receipt moves the approved plan; no receipt or no goal.md there uses HEAD's", () => {
  const dir = repo(leveled(" — files: a.txt"), { "a.txt": "2\n", "extra.txt": "x\n" });
  expect(run(dir, "fence").out).toContain("plan: goal.md at HEAD (no proposal or change receipt)");
  put(dir, ".work/goal.md", readFileSync(join(dir, ".work/goal.md"), "utf8").replace("files: a.txt", "files: a.txt, extra.txt"));
  commit(dir, "widen");
  const sha = receipt(dir, "change");
  const r = run(dir, "fence");
  expect(r.code).toBe(0);
  expect(r.out).toContain(`plan: goal.md at ${sha} (change receipt)`);
  const bare = repo(leveled(" — files: a.txt"), { "a.txt": "2\n" });
  writeFileSync(join(bare, ".work/goal.md"), readFileSync(join(bare, ".work/goal.md"), "utf8") + "\n## Receipts\n\n- yes to the proposal at b6b319d: OK\n");
  commit(bare, "bad receipt");
  expect(run(bare, "fence").out).toContain("plan: goal.md at HEAD (no goal.md at b6b319d");
});

it("a path with non-ASCII characters passes when approved", () => {
  const dir = repo(leveled(" — files: café.txt"), { "café.txt": "x\n" });
  const r = run(dir, "fence");
  expect([r.code, r.out]).toEqual([0, expect.stringContaining("scope fence: pass")]);
  const bad = repo(leveled(" — files: a.txt"), { "naïve.txt": "x\n" });
  const f = run(bad, "fence");
  expect(f.code).toBe(1);
  expect(f.out).toContain("naïve.txt");
});

it("a leveled goal with no files in any step fails the fence; one without Scope: stays off", () => {
  const dir = repo(leveled(""), { "extra.txt": "x\n" });
  const r = run(dir, "fence");
  expect(r.code).toBe(1);
  expect(r.out).toContain("no plan step names files");
  expect(run(dir, "check").code).toBe(1);
  const old = run(repo(goal({ files: "" }), { "extra.txt": "x\n" }), "fence");
  expect([old.code, old.out]).toEqual([0, expect.stringContaining("scope fence: off")]);
});

it("fence with patterns and no --base tries the goal's Base:, origin's default branch, main, then master", () => {
  const mk = (branch) => {
    const dir = mkdtempSync(join(tmpdir(), "generation-test-"));
    dirs.push(dir);
    git(dir, "init", "-q", "-b", branch);
    git(dir, "config", "user.email", "t@t");
    git(dir, "config", "user.name", "t");
    put(dir, "a.txt", "1\n");
    commit(dir, "base");
    git(dir, "switch", "-q", "-c", "light");
    put(dir, "a.txt", "2\n");
    commit(dir, "work");
    return dir;
  };
  const master = mk("master");
  expect(run(master, "fence", "a.txt").code).toBe(0);
  const trunk = mk("trunk");
  let r = run(trunk, "fence", "a.txt");
  expect(r.code).toBe(1);
  expect(r.out).toContain("tried main, origin/main, master, origin/master");
  git(trunk, "update-ref", "refs/remotes/origin/trunk", "trunk");
  git(trunk, "symbolic-ref", "refs/remotes/origin/HEAD", "refs/remotes/origin/trunk");
  r = run(trunk, "fence", "a.txt");
  expect([r.code, r.out]).toEqual([0, "scope fence: pass\n"]);
  const own = mk("main");
  git(own, "branch", "dev", "main");
  put(own, ".work/goal.md", goal({ base: "dev" }));
  commit(own, "goal");
  expect(run(own, "fence", "a.txt").code).toBe(0);
});

it("usage names fence", () => {
  const r = run(newRepo(), "nope");
  expect(r.code).toBe(2);
  expect(r.out).toContain("fence");
});

const storiesGoal = () =>
  [
    "# s", "", "Branch: feat", "Base: main", "Initiative: i", "", "## Goal", "", "Greet.", "",
    "## Stories", "", "### S1 Hello", "", "As a reader, I want hello, so that I feel welcome.", "",
    "1. Given a, when I read it, then hello — check: " + String.fromCharCode(96) + "grep -q hello a.txt" + String.fromCharCode(96),
    "2. Given a, when the owner reads it, then warm — owner: reads a", "",
    "### S2 Bye", "", "1. Given b, when I read it, then bye — check: " + String.fromCharCode(96) + "true" + String.fromCharCode(96), "",
    "## Plan", "",
    "- [x] 1. hello — story: S1 — lead — Feature — files: a.txt — blocked by: none — AFK",
    "  - [ ] spell it",
    "- [ ] 2. bye — story: S2 — lead — Feature — files: b.txt — blocked by: 1 — HITL",
    "- [ ] 3. tidy — lead — Feature — blocked by: 1, 2", "",
  ].join("\n");

it("parses stories, their criteria as promises S<n>.<k>, story links and subtasks", () => {
  const g = parseGoal(storiesGoal());
  expect(g.initiative).toBe("i");
  expect(g.stories.map((s) => [s.id, s.title, s.criteria.length])).toEqual([["S1", "Hello", 2], ["S2", "Bye", 1]]);
  expect(g.promises.map((p) => [p.id, p.kind])).toEqual([["S1.1", "check"], ["S1.2", "owner"], ["S2.1", "check"]]);
  expect(g.steps.map((s) => s.stories)).toEqual([["S1"], ["S2"], []]);
  expect(g.steps[0].subtasks).toEqual([{ done: false, text: "spell it" }]);
  expect(storyLinks(g)).toEqual(["warn: task without a story: 3"]);
  expect(parseGoal(goal()).promises.map((p) => p.id)).toEqual(["1"]);
  expect(parseGoal(storiesGoal()).problems).toEqual([]);
});

it("names what makes stories unusable: a repeated id, no criteria, a criterion not in Given/When/Then", () => {
  const problems = (edit) => parseGoal(edit(storiesGoal())).problems;
  expect(problems((t) => t.replace("### S2 Bye", "### S1 Bye"))).toEqual(["story S1 appears twice"]);
  expect(problems((t) => t.replace(/1\. Given b, when.*\n/, ""))).toEqual(["story S2 has no criteria"]);
  expect(problems((t) => t.replace("1. Given b, when I read it, then bye", "1. Read b"))[0]).toStartWith("criterion S2.1 is not");
  expect(parseGoal(storiesGoal().replace("1. Given b, when I read it, then bye — check: `true`", "1. Read b")).badPromises).toEqual(["1. Read b"]);
});

it("reads a Done-when promise numbered 01. as promise 1", () => {
  expect(parseGoal(goal().replace(/^1\. /m, "01. ")).promises.map((p) => p.id)).toEqual(["1"]);
});

it("tree prints a task naming every story once under the epic, and one naming some under each of them", () => {
  const text = storiesGoal()
    .replace("### S2 Bye", "### S3 Thanks\n\nAs c, I want thanks, so that t.\n\n1. Given c, when I read it, then thanks — check: `true`\n\n### S2 Bye")
    .replace("- [ ] 3. tidy — lead", "- [ ] 3. tidy — story: S1, S2, S3 — lead")
    .replace("1. hello — story: S1", "1. hello — story: S1, S2");
  const lines = run(repo(text, {}), "tree").out.split("\n");
  const count = (word) => lines.filter((l) => l.includes(word)).length;
  expect(count("3. tidy")).toBe(1);
  expect(lines.findIndex((l) => l.includes("3. tidy"))).toBe(lines.findIndex((l) => l.includes("Epic:")) + 1);
  expect(lines.findIndex((l) => l.includes("3. tidy"))).toBeLessThan(lines.findIndex((l) => l.includes("S1 Hello")));
  expect(count("1. hello")).toBe(2);
  expect(lines.some((l) => l.includes("No story"))).toBe(false);
});

it("refuses a task graph with an unknown blocker, a self block or a cycle", () => {
  const g = (step3) => parseGoal(storiesGoal().replace("blocked by: 1, 2", step3));
  expect(graphProblems(g("blocked by: 1, 2"))).toEqual([]);
  expect(graphProblems(g("blocked by: 9"))).toEqual(["step 3 is blocked by 9, which is not a step of the plan"]);
  expect(graphProblems(g("blocked by: 3"))).toEqual(["step 3 is blocked by itself"]);
  expect(graphProblems(parseGoal(storiesGoal().replace("blocked by: none", "blocked by: 3")))).toEqual(["steps block each other in a cycle: 1 → 3 → 1"]);
});

it("mirrors a goal as epic > stories > tasks, blockers first, with a marker and the source commit", () => {
  const items = mirrorItems(parseGoal(storiesGoal()), { branch: "feat", sha: "abc123" });
  expect(items.map((i) => [i.id, i.parent, i.blockedBy])).toEqual([
    ["epic", null, []], ["S1", "epic", []], ["S2", "epic", []],
    ["T1", "S1", []], ["T2", "S2", ["T1"]], ["T3", "epic", ["T1", "T2"]],
  ]);
  expect(items[4].labels).toEqual(["type:task", "ready-for-human"]);
  expect(items[1].body).toEndWith("<!-- zen: feat S1 -->\nsource: goal.md@abc123, edit there");
  expect(sameText(items[1].body.replace(/\n/g, "\r\n") + "\n", items[1].body)).toBe(true);
  expect(sameText("a  \nb", "a\nb")).toBe(false);
  const rec = parseRecord(recordText("github", { repo: "o/r", branch: "feat", sha: "abc123" }, new Map([["epic", 1], ["S1", 2]])));
  expect([rec.repo, rec.branch, rec.sha, [...rec.numbers]]).toEqual(["o/r", "feat", "abc123", [["epic", 1], ["S1", 2]]]);
});

it("publish --dry-run prints a valid sh script and needs no tracker", () => {
  const dir = newRepo();
  git(dir, "switch", "-q", "-c", "feat");
  put(dir, ".work/goal.md", storiesGoal());
  commit(dir, "goal");
  for (const tracker of ["github", "gitlab"]) {
    const r = run(dir, "publish", tracker, "--repo", "o/r", "--dry-run");
    expect(r.code).toBe(0);
    expect(spawnSync("sh", ["-n"], { input: r.out }).status).toBe(0);
    for (const bad of [["--dry-run"], ["--repo", "o/r", "--dryrun"], ["--repo", "o/r", "--dry-run", "--dry-run"], ["x", "--repo", "o/r"]]) expect(run(dir, "publish", tracker, ...bad).code).toBe(2);
  }
  expect(run(dir, "publish", "jira", "--repo", "o/r").code).toBe(2);
});
