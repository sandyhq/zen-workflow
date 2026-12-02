// The one-way mirror of a generation on GitHub or GitLab: what each issue says, the sh script that creates
// them, the record of which issue is which, and reading them back. goal.md in git is the source; nothing here writes it.
//
// Data shape.
//   item:   { id: "epic" | "S<n>" | "T<n>", kind: "epic" | "story" | "task", title, body, labels: string[],
//             parent: id | null, blockedBy: id[] }
//   body:   ends in a hidden marker <!-- zen: <branch> <id> --> and the line "source: goal.md@<sha>, edit there"
//   repo:   the target the owner names: owner/name (GitHub) or group/name (GitLab); never a default
//   record: .work/mirror/<tracker>.tsv, committed by publish: repo, branch, source sha, then "<id>\t<number>"
//           per issue. Which issue is which lives there, in git, not in issue bodies a tracker user can edit.
//   issue:  { number, title, body } as read back from the tracker
import { spawnSync } from "node:child_process";

export const TRACKERS = ["github", "gitlab"];

// The entries of a step's "— blocked by: 1, 2" field, as written ("none" gives none).
const blockerWords = (step) =>
  (/\s[—–-]+\s*blocked by:\s*(.*?)(?=\s[—–-]+\s|$)/.exec(step.text)?.[1] ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s && s !== "none");
const blockers = (step) => blockerWords(step).map(Number);

// What stops the plan from being a task graph: a blocker that is not a step of the plan, a step blocked by
// itself, a cycle. publish refuses, before any tracker call, while this has anything.
export function graphProblems(goal) {
  const known = new Set(goal.steps.map((s) => s.n));
  const out = [];
  for (const s of goal.steps) {
    for (const w of blockerWords(s)) {
      const n = Number(w);
      if (!Number.isInteger(n) || !known.has(n)) out.push(`step ${s.n} is blocked by ${w}, which is not a step of the plan`);
      else if (n === s.n) out.push(`step ${s.n} is blocked by itself`);
    }
  }
  if (out.length) return out;
  const byN = new Map(goal.steps.map((s) => [s.n, s]));
  const seen = new Map();
  const visit = (n, path) => {
    if (seen.get(n) === "done") return null;
    if (seen.get(n) === "open") return [...path.slice(path.indexOf(n)), n];
    seen.set(n, "open");
    for (const b of blockers(byN.get(n))) {
      const cycle = visit(b, [...path, n]);
      if (cycle) return cycle;
    }
    seen.set(n, "done");
    return null;
  };
  for (const s of goal.steps) {
    const cycle = visit(s.n, []);
    if (cycle) return [`steps block each other in a cycle: ${cycle.join(" → ")}`];
  }
  return [];
}

// Steps with their blockers first, otherwise in plan order. Needs a plan without graphProblems.
function blockersFirst(steps) {
  const out = [];
  const placed = new Set();
  let rest = [...steps];
  while (rest.length) {
    const take = rest.filter((s) => blockers(s).every((n) => placed.has(n)));
    if (!take.length) throw new Error(`steps ${rest.map((s) => s.n).join(", ")} wait on each other or on no step; run graphProblems first`);
    for (const s of take) placed.add(s.n);
    out.push(...take);
    rest = rest.filter((s) => !take.includes(s));
  }
  return out;
}

const footer = (branch, sha, id) => `\n\n---\n\n<!-- zen: ${branch} ${id} -->\nsource: goal.md@${sha}, edit there`;

// What the tracker holds for a goal: the epic, its stories, its tasks (blockers first).
export function mirrorItems(goal, { branch, sha }) {
  const foot = (id) => footer(branch, sha, id);
  const storyIds = new Set(goal.stories.map((s) => s.id));
  const items = [{ id: "epic", kind: "epic", title: goal.title, labels: ["type:epic"], parent: null, blockedBy: [], body: (goal.goalText || goal.title) + foot("epic") }];
  for (const s of goal.stories) {
    const criteria = s.criteria.map((c) => `- [ ] ${c.text} — ${c.kind}: ${c.kind === "check" ? `\`${c.cmd}\`` : c.cmd}`);
    const body = [s.description, "## Acceptance criteria", criteria.join("\n")].filter(Boolean).join("\n\n");
    items.push({ id: s.id, kind: "story", title: `${s.id} ${s.title}`, labels: ["type:story"], parent: "epic", blockedBy: [], body: body + foot(s.id) });
  }
  for (const t of blockersFirst(goal.steps)) {
    const ready = /\bHITL\b/.test(t.text) ? ["ready-for-human"] : /\bAFK\b/.test(t.text) ? ["ready-for-agent"] : [];
    const subtasks = t.subtasks.map((x) => `- [${x.done ? "x" : " "}] ${x.text}`).join("\n");
    items.push({
      id: `T${t.n}`,
      kind: "task",
      title: `${t.n}. ${t.title}`,
      labels: ["type:task", ...ready],
      parent: t.stories.find((id) => storyIds.has(id)) ?? "epic",
      blockedBy: blockers(t).map((n) => `T${n}`),
      body: [t.text, subtasks].filter(Boolean).join("\n\n") + foot(`T${t.n}`),
    });
  }
  return items;
}

const q = (s) => `'${String(s).replaceAll("'", "'\\''")}'`;
const v = (id) => (id === "epic" ? "EPIC" : id);
const heredoc = (body) => {
  let tag = "ZEN_BODY";
  while (body.split("\n").includes(tag)) tag += "_";
  return { tag, lines: [...body.split("\n"), tag] };
};
const LABEL_TEXT = {
  "type:epic": "zen: one generation, one goal.md",
  "type:story": "zen: a story of goal.md",
  "type:task": "zen: a plan step of goal.md",
  "ready-for-agent": "Fully specified, ready for an AFK agent",
  "ready-for-human": "Requires human implementation",
};

// The sh script that creates the items on GitHub with gh: labels first, then each issue as a sub-issue
// of its parent with its native blocked-by edges. Every call names the repo. Every issue stays open:
// publish closes nothing.
function githubScript(items, repo) {
  const R = `--repo ${q(repo)}`;
  const out = [];
  for (const l of [...new Set(items.flatMap((i) => i.labels))]) out.push(`gh label create ${R} ${q(l)} --description ${q(LABEL_TEXT[l] ?? "zen")} 2>/dev/null || true`);
  for (const it of items) {
    const flags = [R, `--title ${q(it.title)}`, `--label ${q(it.labels.join(","))}`];
    if (it.parent) flags.push(`--parent "$${v(it.parent)}"`);
    if (it.blockedBy.length) flags.push(`--blocked-by "${it.blockedBy.map((b) => `$${v(b)}`).join(",")}"`);
    const h = heredoc(it.body);
    out.push(`${v(it.id)}=$(gh issue create ${flags.join(" ")} --body-file - <<'${h.tag}'`, ...h.lines, ")", `${v(it.id)}=\${${v(it.id)}##*/}`);
    out.push(`echo "${it.id} #$${v(it.id)}"`);
  }
  return out;
}

// The sh script for GitLab with glab, on what the Free tier has: the epic and the stories are labelled issues,
// each story linked to the epic; a task is a GitLab task, a child of its story (or of the epic issue);
// blocked-by goes as a note, since native blocking links need Premium. Missing labels are created by GitLab.
// Every call names the repo; publish closes nothing.
function gitlabScript(items, repo) {
  const R = `--repo ${q(repo)}`;
  const out = ["zen_iid() { grep -Eo '/-/(issues|work_items)/[0-9]+' | tail -n 1 | grep -Eo '[0-9]+$'; }"];
  for (const it of items) {
    const h = heredoc(it.body);
    if (it.kind === "task") {
      out.push(`${v(it.id)}=$(glab work-items create ${R} --type task --title ${q(it.title)} --parent "$${v(it.parent)}" --description-file - --output json --jq .iid <<'${h.tag}'`, ...h.lines, ")");
      out.push(`glab issue update ${R} "$${v(it.id)}" --label ${q(it.labels.join(","))}`);
      if (it.blockedBy.length) out.push(`glab issue note ${R} "$${v(it.id)}" --message "Blocked by: ${it.blockedBy.map((b) => `#$${v(b)}`).join(", ")}"`);
    } else {
      const link = it.parent ? ` --linked-issues "$${v(it.parent)}" --link-type relates_to` : "";
      out.push(`${v(it.id)}=$(glab issue create ${R} --title ${q(it.title)} --label ${q(it.labels.join(","))}${link} --yes --description-file - <<'${h.tag}' | zen_iid`, ...h.lines, ")");
    }
    out.push(`echo "${it.id} #$${v(it.id)}"`);
  }
  return out;
}

export function mirrorScript(tracker, items, { branch, sha, repo }) {
  const head = ["#!/bin/sh", `# zen: mirror of goal.md@${sha} (${branch}) on ${tracker === "github" ? "GitHub" : "GitLab"} ${repo}, by generation.mjs publish`, "set -e"];
  return `${[...head, ...(tracker === "github" ? githubScript(items, repo) : gitlabScript(items, repo))].join("\n")}\n`;
}

// The record publish commits, and reading it back.
export const recordText = (tracker, { repo, branch, sha }, numbers) =>
  [`# zen mirror on ${tracker}, written by generation.mjs publish and read by drift: which issue is which`, `repo\t${repo}`, `branch\t${branch}`, `source\t${sha}`, ...[...numbers].map(([id, n]) => `${id}\t${n}`), ""].join("\n");

export function parseRecord(text) {
  const rec = { repo: null, branch: null, sha: null, numbers: new Map() };
  for (const line of text.split("\n")) {
    const [k, val] = line.split("\t");
    if (line.startsWith("#") || !val) continue;
    if (k === "repo") rec.repo = val;
    else if (k === "branch") rec.branch = val;
    else if (k === "source") rec.sha = val;
    else rec.numbers.set(k, Number(val));
  }
  return rec;
}

// Text as a tracker may hand it back: CRLF line ends and blanks at the very end. Blanks inside a body
// count (two trailing spaces are a Markdown line break).
export const sameText = (a, b) => {
  const norm = (s) => String(s ?? "").replace(/\r\n/g, "\n").replace(/\s+$/, "");
  return norm(a) === norm(b);
};

// Every issue of the repo, every page, as [{ number, title, body }], or { error }. GitHub lists pull
// requests as issues too; they are left out. GitLab returns every state when none is asked for.
export function fetchIssues(root, tracker, repo) {
  const [cmd, args] =
    tracker === "github"
      ? ["gh", ["api", `repos/${repo}/issues?state=all&per_page=100`, "--paginate", "--slurp"]]
      : ["glab", ["api", `projects/${encodeURIComponent(repo)}/issues?per_page=100`, "--paginate", "--output", "ndjson"]];
  const r = spawnSync(cmd, args, { cwd: root, encoding: "utf8", maxBuffer: Infinity });
  if (r.error) return { error: `${cmd} could not run: ${r.error.message}` };
  if (r.status !== 0) return { error: `${cmd} ${args.slice(0, 2).join(" ")} exited ${r.status}: ${(r.stderr ?? "").trim().split("\n").slice(-3).join(" ")}` };
  try {
    const text = r.stdout.trim();
    let rows;
    try {
      rows = [JSON.parse(text || "[]")].flat(2);
    } catch {
      rows = text.split("\n").filter(Boolean).flatMap((l) => [JSON.parse(l)].flat());
    }
    return { issues: rows.filter((i) => !i.pull_request).map((i) => ({ number: i.number ?? Number(i.iid), title: i.title ?? "", body: i.body ?? i.description ?? "" })) };
  } catch (e) {
    return { error: `${cmd} printed what is not JSON: ${e.message}` };
  }
}
