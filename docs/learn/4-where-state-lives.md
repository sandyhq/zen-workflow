---
title: "4. Where state lives"
introduces: [goal file, backlog note, memory, evidence, lineage file]
uses: [request, check, promise, owner, proposal, yes, receipt, generation, lead]
previews: [/zen]
---

# 4. Where state lives

A [generation](./3-the-generation.md) can outlive any chat. zen keeps its state in files committed on the branch, so a new session, on any machine and in either runtime, reads where the work stands from git.

```mermaid
flowchart LR
  repo[(repository)] --> work[".work/<br/>committed with the branch"]
  work --> goal["goal.md<br/>goal, promises, plan, receipts,<br/>where it stands. Removed at the close"]
  work --> checks["checks/<br/>scripts the promises call.<br/>Removed with goal.md"]
  work --> backlog["backlog/SLUG.md<br/>one finding, not done.<br/>Outlives the generation"]
  work --> memory["memory.md<br/>direction and open threads<br/>across generations"]
  work --> evidence["evidence.md<br/>last output of every check.<br/>Ignored by git"]
  repo --> lineage["lineage/DATE-BRANCH.md<br/>one per closed generation.<br/>Never edited"]
  repo --> decisions["docs/decisions/<br/>decision records.<br/>Superseded, never edited"]
```

## The goal file

The **goal file** is `.work/goal.md`: a generation's goal, [promises](./2-promises-and-the-proposal.md), plan, [receipts](./2-promises-and-the-proposal.md) and current state. The [lead](./3-the-generation.md) commits it on the generation's branch and rewrites its "Where it stands" section at every commit. This is that section from the goal that built this site, partway through and shortened:

```text
Build: step 2 merged (aa96aca; site.sh 0, selftest 0, check fails only on stubs).
Running: step 1, step 5, step 7. Fix attempts: 0.
Not yet seen: Mermaid drawing in a browser.
```

When a session dies mid-build, start a new one on the same branch and type `/zen` ([page 8](./8-the-layers.md)). It runs `generation.mjs status`, which reads the goal file from the last commit and prints the next step. Uncommitted edits are invisible to it, so the lead commits before it relies on a change.

## Evidence

**Evidence** is `.work/evidence.md`: what the last run of every [check](./1-tasks-and-checks.md) printed. `generation.mjs check` writes it after it reruns every promise's check on a clean checkout of the last commit. Git ignores the file. Picking up never reruns the checks, which can be slow or have side effects; it reads this file instead.

## Backlog notes

A **backlog note** is `.work/backlog/SLUG.md`: one finding that was found and not done. When the agent finds a problem outside the goal, it files a note through [`note`](../reference/skills/note.md) instead of widening the goal. The note outlives the generation; a later goal lands it, and that goal's close removes it.

The final read of zen's Matt Pocock fold turned up one: two skills gave no tie-break between them. It predated the fold, so it became a note, not more scope.

An issue tracker is optional. The files in `.work/` are the source of truth. A tracker can mirror them for a team, and when the two differ, the file in git wins.

## Memory

**Memory** is `.work/memory.md`: direction and open threads that span generations. It holds no run logs, test numbers or debug output; git, the evidence file and the record of each generation own those. A memory longer than a screen means finished threads stayed, and the next close prunes it.

| Holds | Home |
|---|---|
| where this generation is | "Where it stands" in the goal file |
| direction and open threads across generations | `.work/memory.md` |
| a rule that guards a future mistake | `AGENTS.md` ([page 7](./7-result-and-close.md)) |

## Lineage files

A **lineage file** is `lineage/DATE-BRANCH.md`: the record of a closed generation. `generation.mjs lineage` writes it at the close from the committed goal file: each promise with its result, the plan, the receipts and the lessons. It is never edited afterwards. zen's first one is `lineage/2026-12-02-feat-mattpocock-fold.md`.

## Decision records

Decisions that cost something to undo live in `docs/decisions/` (or a repository's own `docs/adr/`). A decision record is never edited: a new decision supersedes it and links to it. Pages that say what must hold, such as `AGENTS.md` and the decision records, change only with your yes.

## Try it

In a repository with an open generation, start a fresh session on its branch:

```text
/zen where does this goal stand?
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:zen` in place of `/zen`.

Compare the answer with `git show HEAD:.work/goal.md`. Then file a finding without widening the goal:

```text
/note tally prints nothing for an empty file; it should print 0
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:note` in place of `/note`.
