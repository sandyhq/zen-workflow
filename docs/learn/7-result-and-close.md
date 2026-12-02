---
title: "7. Result and close"
introduces: [result, close, lesson]
uses: [request, check, promise, owner, proposal, yes, receipt, generation, lead, goal file, backlog note, memory, evidence, lineage file, plan step, review, model family]
previews: [/zen]
---

# 7. Result and close

The build is over when every [promise's](./2-promises-and-the-proposal.md) check passes on a clean checkout and the [review](./6-delegates-and-reviews.md) findings each have a disposition. Two things remain: your second [yes](./2-promises-and-the-proposal.md), and the close.

## The result

The **result** is the message after the checks and the review. The lead pushes the generation's branch, opens its pull request, and sends you:

1. First, what you can now see, the way the proposal showed it: a command and its output, a page, a diff.
2. Each promise with its [evidence](./4-where-state-lives.md), and what its check cannot see. A pass means only that the check found no problem in its scope.
3. Each `owner:` promise with what the lead observed, for you to judge.
4. What changed since the proposal, the open findings, and any failing lesson check.
5. The next goal it would take, from the [backlog notes](./4-where-state-lives.md) and the project's open goals.
6. Last, one optional line: "Anything to change next time?"

For the tally `--json` goal, the top of a result could read like this (the figures are made up):

```text
node tally.mjs --json notes.txt now prints {"words": {...}, "total": 412}.
1. Same counts as JSON: node --test, 14 passed, 0 failed. It does not cover files over 1 MB.
2. JSON shape (owner): one sample is above. Is it easy to read in a script?
```

Your yes is recorded as a `yes to the result` [receipt](./2-promises-and-the-proposal.md). It accepts every `owner:` promise. If you answer with a change, the lead writes it as an open [plan step](./5-the-plan-as-a-task-graph.md), commits, builds it, and sends the result again. Any change outside `.work/` after your yes makes the result stale, and it goes out again.

## Lessons

A **lesson** is a rule learned in a generation, kept in `AGENTS.md` with the check that guards it. Write one only when the next agent would repeat the mistake without it. zen's Matt Pocock fold left this one in the repository's `AGENTS.md`:

```text
Folding an upstream skill set in: loss checks (every file has a home, every sentence found)
don't show that imported instructions obey zen's rules. Have a reviewer of another model
family read the fold ...
```

A lesson ends in `— check: <command>`, or in `— no check:` with the reason. A lesson that repeats one already there goes through [`correct`](../reference/skills/correct.md), which turns a repeated mistake into a lint, a test or a structure.

## The close

The **close** is the last commit of a generation. It runs in this order:

```mermaid
flowchart TD
  l["write lessons in the goal file, commit"] --> lin["generation.mjs lineage<br/>writes the lineage file"]
  lin --> move["move each lesson to AGENTS.md with its check"]
  move --> prune["remove landed backlog notes,<br/>prune memory"]
  prune --> rm["git rm .work/goal.md and .work/checks/<br/>stage every file by name"]
  rm --> commit["close commit"]
  commit --> merge(["you merge"])
```

After the close, the goal file is gone from the branch and the [lineage file](./4-where-state-lives.md) holds the record. The merge waits for your yes.

## Stopping early

If you say stop, or cut scope, the lead offers three choices with its recommendation:

- **Continue:** the plan stays as it is.
- **Close early:** you name the promises to defer; what passes merges, and each deferred promise becomes a backlog note.
- **Abort:** nothing merges. The record and the notes still land, on a branch of their own.

## Try it

On the branch of a goal whose checks pass:

```text
/zen send the result
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:zen` in place of `/zen`. [Page 8](./8-the-layers.md) explains `/zen`.

Read it for each promise's evidence and what the check cannot see. Answer "yes", then read the close commit: `git show --stat HEAD`.
