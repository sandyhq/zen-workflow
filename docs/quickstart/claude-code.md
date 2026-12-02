---
title: "Claude Code"
---

# Quick start: Claude Code

You install zen as a Claude Code plugin, confirm it loaded, and finish one small task with a [check](../learn/1-tasks-and-checks.md). It takes about 15 minutes.

## What you need

- Claude Code with the `claude plugin` command, signed in. The install below was run on Claude Code 2.1.322.
- Git.
- Node.js 20 or newer. The task changes a tiny Node program.

## Install

Add the zen marketplace, then install the plugin from it:

```bash install
claude plugin marketplace add sandyhq/zen-workflow
claude plugin install zen@zen
```

The plugin has no hooks. It adds skills and four agents.

## Confirm zen loaded

```bash verify
claude plugin details zen@zen
```

The output lists `Skills (79)`, `Agents (4)` and `Hooks (0)`.

Then start `claude` in any folder and type `/zen:`. The menu lists the zen skills. Claude Code puts the plugin name in front of each skill, so the entry point [`zen`](../reference/skills/zen.md) is `/zen:zen`. The agents show up as `zen:zen-agent` and so on.

## Your first task

The task: a small Node program, **tally**, prints a stack trace when you give it a file that does not exist. You make it fail politely. You decide what it prints, and a check verifies it does.

Copy tally out of a zen clone into a new, empty folder of its own. Each step runs only if the one before it worked:

```bash setup
{ [ -d ~/zen ] || git clone https://github.com/sandyhq/zen-workflow ~/zen; } &&
cd "$(mktemp -d)" && pwd &&
cp ~/zen/docs/sample/{package.json,tally.mjs,tally.test.mjs} . &&
git init -q && git add -A && git commit -qm "tally as handed out" &&
node --test
```

The last line runs the program's six tests. They pass. They don't test a missing file, so they can't tell you the work is done. The check can. Run it now:

```bash
bash ~/zen/docs/sample/exercises/l1/check.sh
```

It fails with `FAIL: missing file: stderr lacks 'tally: cannot read <file>'`. That failure is where you start.

## Try it

Start `claude` in the folder the setup printed and type:

```text
/zen:zen tally prints a stack trace when the file does not exist. Make it fail politely.
```

The agent restates the goal and asks what the message and the exit code should be. It edits nothing yet. Answer with:

```text
Yes. Print "tally: cannot read <file>" to stderr, exit 1, and add a test.
```

The agent commits the change on a branch and shows you the result. Run the check again in that folder:

```bash
bash ~/zen/docs/sample/exercises/l1/check.sh
```

It prints `ok: a missing file gives one line and exit 1; tests pass` and exits 0. The request is done because that check passed, not because the code looks right.

[L1 A small task with a check](../ladder/l1-a-small-task-with-a-check.md) explains each step of this run.

## Next

Read [Learn 1: Requests and checks](../learn/1-tasks-and-checks.md). It starts with what you just did.
