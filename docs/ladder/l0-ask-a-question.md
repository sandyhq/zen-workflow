---
title: "L0 Ask a question"
---

# L0 Ask a question

**Needs:** [Learn 1](../learn/1-tasks-and-checks.md).

## What you learn

- A [skill](../learn/1-tasks-and-checks.md) runs when you type its name as a slash command.
- A question gets an answer, not a proposal. The agent reads the code and changes nothing.
- Even an answer can have a [check](../learn/1-tasks-and-checks.md): a file you can test against the real code.

## The sample: tally

`docs/sample/` holds **tally**, a tiny Node command with no dependencies. `node tally.mjs <file>` prints each word with its count, then a `total` line. Its tests run with `node --test`. Every level of the ladder uses it.

## Setup

Copy the sample out of the zen checkout into a new, empty folder of its own, so the exercise never touches zen. Each step runs only if the one before it worked:

```bash setup
ZEN=~/path/to/zen    # your clone of https://github.com/sandyhq/zen-workflow
cd "$(mktemp -d)" && pwd &&
cp "$ZEN"/docs/sample/{package.json,tally.mjs,tally.test.mjs} . &&
git init -q && git add -A && git commit -qm "tally as handed out" &&
node --test          # 6 tests pass
```

Start your agent in the folder the setup printed: `claude` or `pi`. The exercise folder (`exercises/`) stays in the zen checkout, so the agent can't read the solution.

## Try it

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.
On Pi: put `skill:` after the slash, for example `/skill:zen`.

The skill here is [`how`](../reference/skills/how.md). It explores the code and explains it.

```text
/how does tally split a file's text into words? Name the function that does it and quote its line of code. Write the answer to ANSWER.md.
```

## What you should see

- The agent reads `tally.mjs` and answers that `splitWords` does it, with its `text.match(...)` line.
- It writes `ANSWER.md` and edits nothing else. `git status --short` lists only `ANSWER.md`.
- It asks you nothing and sends no proposal, because a question is not [planned work](../learn/3-the-generation.md).

## Check

Run it in that folder:

```bash
bash "$ZEN"/docs/sample/exercises/l0/check.sh
```

It passes (exit 0) when `ANSWER.md` names `splitWords` and quotes that function's real line from `tally.mjs`. It fails on the sample as handed out, because `ANSWER.md` does not exist. It cannot judge whether the explanation is good, so read it yourself.

Next: [L1 A small task with a check](./l1-a-small-task-with-a-check.md).
