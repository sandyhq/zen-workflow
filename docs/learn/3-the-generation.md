---
title: "3. The generation, top to bottom"
introduces: [planned work, light path, generation, lead, scope level, assurance level, ideas not built]
uses: [request, check, promise, owner, proposal, yes, receipt]
previews: [worker, /zen]
---

# 3. The generation, top to bottom

Not every [task](./1-tasks-and-checks.md) gets a [proposal](./2-promises-and-the-proposal.md). zen sorts requests by the decisions they leave open, then picks one of three paths.

## Planned work

**Planned work** leaves open a decision you would judge:

- the shape of an interface the request does not spell out (a flag, a command, a schema, a dependency);
- a choice between real design alternatives;
- a [promise](./2-promises-and-the-proposal.md) only you can judge;
- several steps that each need their own [check](./1-tasks-and-checks.md).

Size does not decide it. A request that settles every such decision is not planned work at any size. A bug fix, an investigation, or a question has no proposal.

| Request about tally | Planned work? | Path |
|---|---|---|
| "`well-known` counts as two words. Fix it." | No: a bug fix | straight to the fix, test-first |
| "Add `--top N`." Ties left open. | Yes, small: one commit, every promise has a check | light path |
| "Add `--json`." Output shape left to you. | Yes: the shape is an `owner:` promise | generation |

## Scope and assurance

Two levels set how much a task changes and how sure you want to be. The **scope level** says how much the diff may hold: `minimal` is only the asked change, `sensible` adds what the change breaks (its callers, the test that guards it, the docs it makes false), and `broad` also leaves the touched area better. The **assurance level** sets how heavy the path is: `quick` runs the change's own check once, `standard` is the light path below, and `certain` is the full generation, always reviewed. Any scope goes with any assurance: `/skill:zen minimal certain: rename --foo to --bar` changes one flag and still gets the full generation. With no levels, the agent asks once per session and recommends `minimal standard`.

At every level the agent also states the files it will change before the first edit and runs the fence before the result; a red fence is advisory below `certain`.

What a level leaves out is not dropped. The reply ends with **ideas not built**, one line each, and none of it is in the diff. [Choose scope and assurance](../guides/choose-scope-and-assurance.md) has all nine pairs and the defaults.

## The light path

The **light path** is for small planned work that fits one commit and has no promise only you can judge. It keeps the proposal and the result and drops the rest: no files for the goal, no review round, no record at the close. The proposal and the result happen in the chat, and the commit message quotes your [yes](./2-promises-and-the-proposal.md). If the work outgrows one commit, the agent tells you and switches to the full path. The light path is assurance `standard`. On it the agent also runs `generation.mjs fence` against the files the proposal named.

## The generation

A **generation** is one goal on one branch, from your yes to the proposal until the merge. Its state is committed on that branch, so any session can resume it from git. It runs eight steps:

```mermaid
flowchart LR
  pick([1 pick up]) --> frame[2 frame]
  frame --> propose["3 propose<br/>you say yes"]
  propose --> build[4 build]
  build --> check{5 check}
  check -- fails --> build
  check -- passes --> review[6 review]
  review --> result["7 result<br/>you say yes"]
  result --> close[8 close]
  close --> merge([you merge])
```

1. **Pick up.** Find an open goal on this branch and resume it, or start a new one.
2. **Frame.** Branch, write the goal, the promises and the plan, run each check and note that it fails.
3. **Propose.** Send the proposal and stop. Commit your yes as a [receipt](./2-promises-and-the-proposal.md).
4. **Build.** Work through the plan.
5. **Check.** Rerun every promise's check on a clean checkout. A failure goes back to Build.
6. **Review.** A model of another vendor reads the whole change ([page 6](./6-delegates-and-reviews.md)).
7. **Result.** Show what you can now see, each promise with its evidence. You say yes again ([page 7](./7-result-and-close.md)).
8. **Close.** Record what happened and what was learned. The merge waits for your yes.

## Who decides what

The **lead** is the agent that owns a generation. It writes the goal, ticks steps, records receipts and opens the pull request. It merges only on your yes to that merge. It can hand pieces of the plan to [workers](./6-delegates-and-reviews.md), fresh agents that each build one piece and report back.

```mermaid
sequenceDiagram
  participant O as Owner
  participant L as Lead
  participant D as Delegate
  participant R as Reviewer
  O->>L: the request
  L->>O: proposal
  Note over O: decides: yes, or changes
  L->>D: one piece of the plan
  Note over D: decides how to build its piece
  D->>L: commit and report
  Note over L: decides what lands, ticks the step
  L->>R: the whole change
  Note over R: decides what to flag
  R->>L: findings
  Note over L: decides each finding: fix, note, or reject
  L->>O: result
  Note over O: decides: yes, then merges
```

Two decisions are yours alone, the two yeses, plus the merge. Everything between them runs without you.

The goal that built zen's Matt Pocock fold shows the shape at full size: a plan of 12 steps, nine of them built by other agents, and two receipts, one for the proposal and one for the result.

## Try it

```text
/zen add --top N to tally: print only the N most frequent words
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:zen` in place of `/zen`. [Page 8](./8-the-layers.md) shows how `/zen` picks the path.

The request leaves ties open, so expect a short proposal in the chat: the light path. Then try `/zen add --json to tally` and compare: the shape is yours to judge, so it starts a generation.
