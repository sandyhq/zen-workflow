---
title: "1. Requests and checks"
introduces: [skill, request, check]
uses: []
previews: [/zen]
---

# 1. Requests and checks

zen changes one thing first: what "done" means. A change is done when a command you can rerun says so, not when the agent says so and not when the code compiles.

## Skills

A **skill** is a folder with a `SKILL.md` file. The agent loads it in two ways: when the file's description matches your request, or when you type its slash command. zen is a set of skills. Most of what you will use in this path are skills, such as [`how`](../reference/skills/how.md), which explains how code works now, and [`tdd`](../reference/skills/tdd.md), which fixes a bug test-first.

On Claude Code: type a skill's command with the plugin name in front: `/zen:how`.

On Pi: type it as `/skill:how`.

## Tasks

A **task** is one thing you ask the agent to get done. "Fix the word count for hyphenated words" is a task. "Make tally better" is not: nobody can say when it is finished.

The examples in this path use tally, a small Node program in `docs/sample/`. `node tally.mjs <file>` prints the word counts of a file, and `node --test` runs its tests. It has a known bug: it counts `well-known` as two words.

## Checks

A **check** is a command that exits 0 when a stated result holds. It is the evidence that the result holds. For the tally bug, the request and its check look like this:

| Part | For the tally bug |
|---|---|
| Task | Count `well-known` as one word. |
| Check | `node --test`, with a test that feeds tally `a well-known fact` and expects 3 words. |

Three rules make a check worth trusting:

1. **It fails before the work.** Run it first and watch it exit 1. A check that already passes shows nothing about the change, unless it guards behavior the change must keep.
2. **It runs the real thing.** `node --test` runs tally. "The file has no syntax errors" does not.
3. **It runs on a clean checkout.** Output from your working tree can depend on files that were never committed. zen reruns each check on a fresh checkout of the last commit.

```mermaid
flowchart LR
  task[task] --> before["run the check<br/>exit 1"]
  before --> work[change the code]
  work --> after["run the check<br/>exit 0"]
  after --> done([done])
  after -- exit 1 --> work
```

When the agent reports a result, it quotes the check and its output. "Tests pass" with no command and no output is a claim, not evidence. Ask for the command.

## Try it

Ask a question first. It changes nothing:

```text
/how how does tally split a line into words?
```

Then state a request with its check. [`/zen`](./8-the-layers.md) hands the request to zen; page 8 explains what it does with it.

```text
/zen tally counts "well-known" as two words. Fix it. Done when node --test passes and includes a test that failed before the fix.
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:how` and `/skill:zen` in place of `/how` and `/zen`.

Read the reply for the test that failed first, the command, and its output.
