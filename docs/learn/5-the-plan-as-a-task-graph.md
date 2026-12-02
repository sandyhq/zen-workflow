---
title: "5. The plan as a task graph"
introduces: [plan step, blocking edge, frontier, AFK, HITL]
uses: [request, check, promise, owner, proposal, yes, generation, lead, goal file, evidence]
previews: [worker, playbook]
---

# 5. The plan as a task graph

The plan in the [goal file](./4-where-state-lives.md) looks like a list. zen reads it as a graph: each line says what it waits for, and everything that waits for nothing finished runs at once.

## Plan steps

A **plan step** is one line of the plan. It names its doer, its [playbook](./8-the-layers.md), the files it changes and its [check](./1-tasks-and-checks.md). It is ticked once its check ran. Here is a plan for two independent tally flags:

```markdown
- [ ] 1. Add --top N — delegate, Sonnet high — Feature — files: tally.mjs, tally.test.mjs — check: node --test — blocked by: none — AFK
- [ ] 2. Add --ignore-case — delegate, Sonnet high — Feature — files: tally.mjs, tally.test.mjs — check: node --test — blocked by: none — AFK
- [ ] 3. Document both flags in the README — lead — Feature — check: node --test — blocked by: 1, 2 — AFK
- [ ] 4. Try both flags on your own notes and say if the output reads well — you — blocked by: 3 — HITL
```

The doer is who builds it: the [lead](./3-the-generation.md), a [worker](./6-delegates-and-reviews.md) with its model, or you. You approved each doer with the plan, so the build needs no new decision from you.

## Blocking edges and the frontier

A **blocking edge** is a step that must be ticked before another step can start: `blocked by: 1, 2` gives step 3 two edges. The **frontier** is the open steps whose blockers are all ticked. They can start now, in parallel.

```mermaid
flowchart LR
  s1["1 --top N<br/>AFK"] --> s3["3 README<br/>AFK"]
  s2["2 --ignore-case<br/>AFK"] --> s3
  s3 --> s4["4 try it<br/>HITL"]
```

At the start the frontier is steps 1 and 2. Once both are ticked, it is step 3; then step 4. Without edges the graph is flat and every step starts at once.

The goal that built this site had ten steps. With steps 2 and 3 ticked, its frontier was steps 1, 5 and 7, and three agents built them side by side.

## AFK and HITL

- **AFK** (away from keyboard): a step an agent builds with no person involved. Only a worker's AFK step fans out to another agent; a step whose doer is the lead runs in the lead.
- **HITL** (human in the loop): a step only a person can do, such as a login, a console or a purchase. It stays open and visible while the other steps go on. [`wizard`](../reference/skills/wizard.md) writes a guided script for it.

A HITL step never waits on you for a decision. Decisions belong in the [proposal](./2-promises-and-the-proposal.md).

## One step's life

```mermaid
stateDiagram-v2
  [*] --> waiting
  waiting --> ready: every blocker ticked
  ready --> claimed: its doer takes it
  claimed --> built: commit
  built --> claimed: check fails, next fix attempt
  built --> checked: check exits 0
  checked --> ticked: lead marks [x] and commits
  ticked --> [*]
```

Readiness and dispatch are two questions. The edges say when a step is ready. The doer and playbook you approved say who runs it. The lead ticks a step only after its check ran, then rewrites "Where it stands" and commits, so the next session sees the same graph.

## Try it

Ask for a plan you can read before anything is built:

```text
/zen add --top N and --ignore-case to tally as two independent steps, plus a README step that waits for both
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:zen` in place of `/zen`.

In the proposal, find each step's `blocked by:` and its AFK or HITL mark, and name the frontier yourself before you say yes.
