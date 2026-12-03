---
title: "Pi"
---

# Quick start: Pi

You install zen as a Pi package, confirm it loaded, and finish one small task with a [check](../learn/1-tasks-and-checks.md). It takes about 15 minutes.

## What you need

- Pi, with a model you can use. Sign in with `/login` inside Pi if you haven't. The install below was run on Pi 1.7.0.
- Git.
- Node.js 20 or newer. The task changes a tiny Node program.

## Install

Pi installs a git repository as a package. It reads the `pi` field in zen's `package.json`, which points at the skills folder:

```bash install
pi install git:github.com/sandyhq/zen-workflow
```

Pi records the package in `~/.pi/agent/settings.json`. zen ships skills only: it adds no tool or hook to Pi.

## Confirm zen loaded

```bash verify
pi list
```

The output lists `git:github.com/sandyhq/zen-workflow` under `User packages`.

Then start `pi` in any folder and type `/skill:`. The menu lists the zen skills, for example `/skill:zen` and `/skill:how`. Pi puts 56 of the skills in the model's own list. The 25 `principle-` skills are hidden from the model, and zen reads them by path.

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

Start `pi` in the folder the setup printed and type:

```text
/skill:zen tally prints a stack trace when the file does not exist. Make it fail politely.
```

The entry point is [`zen`](../reference/skills/zen.md). The agent restates the goal and asks what the message and the exit code should be. It edits nothing yet. Answer with:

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
