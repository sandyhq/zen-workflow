---
title: "What zen never does without asking"
---

# What zen never does without asking

zen does reversible work on its own and stops before anything it can't take back. This page lists where it stops, and where it doesn't, so you know what to expect before you leave a run alone.

Everything here comes from the Autonomy and Subagents pages of the [`zen`](../reference/skills/zen.md) skill and from the [playbooks](../learn/8-the-layers.md) they name.

## What runs without asking

The rule is "just do it" for reversible work. That includes:

- Edits, commits and test runs on the working branch.
- Any MCP tool, and external actions such as a team chat message, a ticket update, or kicking off an eval.
- Starting [workers](../learn/6-delegates-and-reviews.md) and fixing what a [check](../learn/1-tasks-and-checks.md) or a review finds.
- A finding outside the goal, filed as a [backlog note](../learn/4-where-state-lives.md) through [`note`](../reference/skills/note.md).

If you don't want team chat or ticket updates to go out on their own, say so at the start of the session.

## Where zen stops

| Action | What zen does | Where the rule lives |
|---|---|---|
| Force-push to a shared branch | Pauses and asks. In a merge of two generations it never rebases a pushed branch and never force-pushes. | Autonomy; [Merge generations](../reference/playbooks.md#merge-generations) |
| Deploy | Pauses and asks. | Autonomy |
| Delete data | Pauses and asks. | Autonomy |
| Message a customer | Pauses and asks. | Autonomy |
| Push | Pushes only the generation's own branch, never the default branch. Quick work on the default branch stays local. | [Generation](../reference/playbooks.md#generation) step 7 |
| Merge | Only on your yes to that merge. Without it, the [lead](../learn/3-the-generation.md) opens the pull request and stops. | Generation step 8; [Shipping](../reference/playbooks.md#shipping) |
| Land a stack of pull requests | Only with your landing authority, one pull request at a time, each confirmed before the next. It never changes branch protection and never uses `--admin`. | Shipping |
| Delete a worktree with work in it | Pauses on uncommitted, untracked or ignored files, unreachable commits, a lock, or a chat still using it. Clean, merged and unused trees go without asking. | [Worktree cleanup](../reference/playbooks.md#worktree-cleanup) |
| Push or open a PR to pause | Never, unless one was already out. It commits a `wip:` commit instead. | [Pause safely](../reference/playbooks.md#pause-safely) |
| Change a prescriptive page (`AGENTS.md`, the vision, a decision) | Only through a plan you said yes to, a `yes to the change`, or a lesson at the close. A need found mid-build becomes a backlog note. | Layout |

## Where you say yes

[Planned work](../learn/3-the-generation.md) asks you once before the build and once after it:

1. The [proposal](../learn/2-promises-and-the-proposal.md). zen ends its turn and waits. A headless run with nobody watching waits the same way.
2. The [result](../learn/7-result-and-close.md). Your [yes](../learn/2-promises-and-the-proposal.md) accepts every `owner:` [promise](../learn/2-promises-and-the-proposal.md).

Between them, a promise added, dropped, or given a new check needs a `yes to the change` [receipt](../learn/2-promises-and-the-proposal.md) before the result. A step zen adds while building (at scope `broad`, or at `sensible` for what the change breaks) joins the plan marked `(mine)` and needs a `yes to the change` receipt before the result. At `minimal` it ends the result under "Ideas, not built" instead.

A bug fix, an investigation or a question has no proposal. zen asks only what the code, the log and the docs leave open, in one message.

## Two more stops

- **Another writer on the branch.** When a commit appears on the branch that zen did not make, it tells you before it writes more and asks whether to go on as a second writer or stop one session.
- **A review with no reviewer.** When no model of another [model family](../learn/6-delegates-and-reviews.md) can run, zen records `BLOCKED: independent review` and keeps merge-ready closed. It never counts its own review, passing tests or CI as the verdict.

## Session overrides

"Don't stop", "going to bed", "run until done" or "be fully autonomous" tell zen to keep going without waiting for answers. The Autonomy section names no override for the irreversible pauses in the table above.

## Try it

```text
/zen before you start: list every action in this task that you would stop and ask me about
```

On Claude Code: type `/zen:zen` in place of `/zen`.
On Pi: type `/skill:zen` in place of `/zen`.
