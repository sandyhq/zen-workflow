---
title: "Case study: the Matt Pocock fold"
---

# Case study: the Matt Pocock fold

On 2026-12-02, zen folded Matt Pocock's skill set (`mattpocock/skills` at `fe3b143`, MIT) into its own skills in one [generation](../learn/3-the-generation.md). Its record is [`lineage/2026-12-02-feat-mattpocock-fold.md`](https://github.com/sandyhq/zen-workflow/blob/main/lineage/2026-12-02-feat-mattpocock-fold.md). This page quotes short passages from that record and from the branch's commits, and says what each one shows.

Quotes are exact. Where this page infers something the record doesn't say, it says "inferred".

## 1. The goal, in the owner's words

From the goal file at the framing commit `f62682e`:

> The owner: "how do we cleanly merge mattpocock's skills into zen ... without any dataloss? without losing skills or delitions from zen. without minimizing - at most with some edits - i want to maximize."

The goal keeps the [owner](../learn/2-promises-and-the-proposal.md)'s own words, typos included. Every later [check](../learn/1-tasks-and-checks.md) is measured against this text, not against a summary of it.

## 2. Promises with checks

Three of the seven [promises](../learn/2-promises-and-the-proposal.md):

> 2. No sentence of Matt's markdown is lost: each unit of a folded source is found at its destinations, or is listed in `zen/references/mattpocock/exceptions/` with a reason — check: `node .work/checks/coverage.mjs matt`

> 3. No sentence of zen is lost: each unit of every zen skill file at d56a531 is still in that file, or is listed with a reason (passes before the work; it guards what zen must keep) — check: `node .work/checks/coverage.mjs zen`

> 6. The fold reads as one workflow, not two: [...] — owner: reads those pages and the cold-trial transcript

"Without any dataloss" became two checks a script can run. Promise 3 passed before any work, and says why that is allowed: it guards behavior to keep. Promise 6 can't be scripted, so it ends in `owner:` instead of a command.

The framing commit also names the likeliest failure and its tripwire:

> Likeliest failure: delegates rewrite Matt's text into zen's voice and lose his specifics while the result still reads well. [...] Tripwire: a step whose exceptions exceed 10% of its source units goes back to its delegate.

## 3. A plan step and the first yes

> 2. Frame skills: new `grill` (grilling, grill-me, grill-with-docs, batch-grill-me) and `domain-modeling` [...] — delegate pi anthropic/claude-opus-5-5 high — Feature — files: grill/, domain-modeling/ — check: coverage.mjs matt has no LOST line for these sources

Each [plan step](../learn/5-the-plan-as-a-task-graph.md) names its doer and model, its [playbook](../learn/8-the-layers.md), its files and its check. Steps 2 to 10 went to [workers](../learn/6-delegates-and-reviews.md), each in its own [worktree](../learn/6-delegates-and-reviews.md) (`fold-s<n>`, branch `fold/s<n>`, per commit `4305a4e`). Steps 1, 11 and 12 stayed with the [lead](../learn/3-the-generation.md).

The [receipt](../learn/2-promises-and-the-proposal.md) for the proposal:

> yes to the proposal at f62682e: owner, 2026-12-02: "Steps to carry out: [x] 1 … [x] 12" (all twelve steps of the plan ticked)

The yes was a form with twelve ticked boxes, not the word "yes". The receipt quotes it as given and names the commit it answered.

## 4. The cold trial

The answer key was committed at `390e74f`, "written before the folds land". Then:

> First picks: 10 of 10 match the key (pass mark 8).

The trial also produced three notes. Each got a disposition. One of them:

> #8 pause-safely vs note (no tie-break outside a generation): consider. Both pages predate this fold; filed as a backlog note, not changed here.

A trial that passes still finds things. A problem older than the goal became a [backlog note](../learn/4-where-state-lives.md) instead of more scope.

## 5. The review

> Step 12: review (GPT-6.2 Sol, high) — 16 findings (6 high, 10 medium), every quote confirmed by the lead, all acted on

Claude models wrote the fold; a GPT model reviewed it, per [Learn 6](../learn/6-delegates-and-reviews.md). One finding, from `.work/review-12.md` at `580692e`:

> 7 | M | thermos/SKILL.md:65,104; generation.md:21 | Reviewer seats default to Claude (opus) regardless of the author's family. | Pick each seat by the author's family (other family than the author); if no such seat can run, report the review gate as blocked, per Generation 6.

The fix landed with fix A (merge `903b6d5`). [`thermos`](../reference/skills/thermos.md) step 5 today reads: "Pick each reviewer seat by the author's family". Another finding (#14) is why zen now suggests [`to-questionnaire`](../reference/skills/to-questionnaire.md) to you instead of running it.

Not every finding is accepted as written. The record keeps the reasons:

> Dismissed with reason: the tracker seed templates under zen/references/tracker/ stay verbatim [...]. No second review round (owner rule: at most one).

## 6. The numbers at the end

> Final checks: manifest 234/234, coverage(matt) 0 lost (76 excused of 5194), coverage(zen) 0 lost of 6112, structure 79 skills / 26 playbooks, pi-load 53/53.

"76 excused" means 76 of 5194 source units are listed with a reason instead of found at a destination. The goal file was removed by the close; these numbers live in the [lineage file](../learn/4-where-state-lives.md).

## 7. The lesson

> Sentence coverage proves nothing was lost, not that folded text obeys the host's rules: all 16 review findings were imported instructions contradicting zen [...] with every coverage check green.

Every loss check passed, and the review still found 16 contradictions. That is the case for a [review](../learn/6-delegates-and-reviews.md) across families even when the checks are green.

The close commit `e7ea6c7` moved the lesson to its home. This repository's `AGENTS.md` now says:

> Folding an upstream skill set in: loss checks (every file has a home, every sentence found) don't show that imported instructions obey zen's rules. Have a reviewer of another model family read the fold against `zen/references/layout.md` and `zen/playbooks/generation.md`, and give parallel delegates one rule per recurring pattern (for example, upstream links) in the brief.

## The commits

| Commit | What it was |
|---|---|
| `f62682e` | frame: goal, promises, checks |
| `4305a4e` | build: receipt, step assignment, worker brief, per-step check |
| `390e74f` | build: cold-trial answer key, written before the folds land |
| `85cc0cb`, then one per step | merges of the workers' steps 2 to 10 (`85cc0cb` is step 2, `7821b65` step 3) |
| `351447d` | step 12: review findings and dispositions |
| `903b6d5`, `179c71b` | merges of fix A and fix B |
| `580692e` | step 12 done; the result's receipt names this commit |
| `e7ea6c7` | close: lineage record, lesson to `AGENTS.md`, generation files removed |
| `e24f7b6` | the merge into `main`, which the owner's answer to the result asked for |

## Try it

Read the record and the branch's history yourself:

```text
/why why does thermos pick its reviewer by the author's model family? cite the commits
```

On Claude Code: type `/zen:why`.
On Pi: type `/skill:why`.
