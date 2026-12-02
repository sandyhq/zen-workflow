---
title: "L1 A small task with a check"
---

# L1 A small task with a check

**Needs:** [Learn 1](../learn/1-tasks-and-checks.md) to [Learn 3](../learn/3-the-generation.md).

## What you learn

- Small work that leaves one decision open, at assurance `standard`, takes the [light path](../learn/3-the-generation.md): a [proposal](../learn/2-promises-and-the-proposal.md) in the chat, your [yes](../learn/2-promises-and-the-proposal.md), one commit, a [result](../learn/7-result-and-close.md) in the chat.
- Your yes answers the open decision. The agent does not guess it.
- The request is done when its [check](../learn/1-tasks-and-checks.md) passes, not when the code looks right.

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

The entry point is [`zen`](../reference/skills/zen.md), which routes the request.

```text
/zen tally prints a stack trace when the file does not exist. Make it fail politely.
```

## What you should see

1. **A proposal, and then a stop.** The agent restates the goal, names a [promise](../learn/2-promises-and-the-proposal.md) with its check, and asks what the message and exit code should be. It edits nothing yet. Both are tally's public interface, so you decide them.
2. **Your answer.** Reply with the decision the check below tests:

   ```text
   Yes. Print "tally: cannot read <file>" to stderr, exit 1, and add a test.
   ```

3. **A commit on a branch,** with your yes quoted in its message and a test that runs the real command.
4. **A result.** It shows the failing command before and the passing one after, with the output of `node --test`.

The light path writes no `.work/goal.md` and no lineage file. [L3](./l3-a-full-generation.md) shows the full path.

## Check

Run it in the folder where the work ended up: the agent's branch (`git branch` names it), or `main` after you merged.

```bash
bash "$ZEN"/docs/sample/exercises/l1/check.sh
```

It passes when a missing file gives one `tally: cannot read <file>` line and exit 1, with no stack trace, counting a real file still works, and `node --test` passes. On the sample as handed out it fails, because tally prints a stack trace.

Next: [L2 A bug fixed test-first](./l2-a-bug-fixed-test-first.md).
