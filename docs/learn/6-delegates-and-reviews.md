---
title: "6. Delegates and reviews"
introduces: [delegate, worktree, model family, review, cold trial]
uses: [task, check, promise, owner, proposal, yes, generation, lead, goal file, backlog note, plan step, frontier, AFK]
---

# 6. Delegates and reviews

The lead does not build every [plan step](./5-the-plan-as-a-task-graph.md) itself. It hands steps to fresh agents, merges what they commit, and has a model from another vendor read the whole change.

## Delegates and worktrees

A **delegate** is a fresh agent that builds one plan step in its own worktree, commits, and reports back to the [lead](./3-the-generation.md). A **worktree** is a second checkout of the same repository on its own branch, so parallel delegates don't touch each other's files.

```mermaid
flowchart TD
  lead["lead commits on the generation's branch"] --> add["git worktree add<br/>a branch per step"]
  add --> d1["delegate builds step 1<br/>commits, reports"]
  add --> d2["delegate builds step 2<br/>commits, reports"]
  d1 --> merge["lead merges each branch<br/>into the generation's branch"]
  d2 --> merge
  merge --> recheck["lead reruns the step's check there"]
  recheck --> tick["tick the step, remove<br/>the worktree and its branch"]
```

Each [AFK](./5-the-plan-as-a-task-graph.md) step on the [frontier](./5-the-plan-as-a-task-graph.md) whose doer is a delegate gets its own. What each side may write:

| | Writes | Never writes |
|---|---|---|
| lead | the [goal file](./4-where-state-lives.md), ticks, receipts; pushes its branch, opens the pull request | the merge |
| delegate | the files its step names, local commits, a report as its last reply | the goal file, any push |

A delegate that needs a change outside its files puts it in its report for the lead. Delegates start from the lead's last commit, so the lead commits before it hands out work.

On Claude Code: the lead starts each delegate as a background `zen:zen-agent` subagent, from the zen plugin.

On Pi: zen ships skills only. The lead delegates through the harness's own delegation tool, if it has one, and otherwise builds the steps one after another. A required independent review does not degrade that way: with no delegation tool it stays blocked.

When a step's check still fails after the first try, the lead climbs a ladder: first a check the delegate runs on its own work, then more reasoning effort, then a model of another family (below).

## Model families and review

A **model family** is the vendor line a model comes from, such as Claude or GPT. A **review** is a read of the whole change by a model of another family than the author's. A reviewer of the same family tends to share the author's blind spots.

[`thermos`](/reference/skills/thermos) runs the review on two axes, reported side by side and never merged:

- **Standards:** bugs, breakage, security, and the repository's own rules.
- **Spec:** the change against the [promises](./2-promises-and-the-proposal.md). Missing work, work nobody asked for, and work done wrong.

The review runs once, over the whole branch, after every step landed. Every finding gets a disposition: fixed, a [backlog note](./4-where-state-lives.md), or rejected with a reason. When no model of another family can run, the gate stays closed: the lead records `BLOCKED: independent review` and tells you. Passing tests never stand in for the reviewer.

In zen's Matt Pocock fold, Claude wrote the change and GPT-6.2 Sol reviewed it. It found 16 problems, 6 of them high, while every loss check was green: imported instructions that contradicted zen's own rules.

## Cold trials

A **cold trial** checks instructions that other agents follow. A fresh agent that read only the instructions answers questions against an answer key written before it started. A writer who knows the answer cannot see what the page leaves out; a cold reader can.

The fold's trial gave a fresh Sonnet agent only a copy of the skills and ten routing questions. It matched the key on 10 of 10; the pass mark was 8. This site has its own key, committed before the first page was written.

## Try it

Review a branch you already have, against its merge base with `main`:

```text
/thermos review this branch since main
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:thermos` in place of `/thermos`.

Check which model reviewed, and that it is not the family that wrote the code. Then read the two axes apart.
