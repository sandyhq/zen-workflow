---
title: "L3 A full generation"
---

# L3 A full generation

**Needs:** [Learn 1](../learn/1-tasks-and-checks.md) to [Learn 8](../learn/8-the-layers.md).

## What you learn

- A feature with an open interface is a [generation](../learn/3-the-generation.md): one goal on one branch, with two yeses, to the proposal and to the result.
- The [lead](../learn/3-the-generation.md) writes `.work/goal.md` (the [goal file](../learn/4-where-state-lives.md)) with the [promises](../learn/2-promises-and-the-proposal.md) and a [plan](../learn/5-the-plan-as-a-task-graph.md), and records your yes as a [receipt](../learn/2-promises-and-the-proposal.md).
- The state lives in git. Between the yeses you can stop the session and resume it in a new one.
- [Close](../learn/7-result-and-close.md) writes the [lineage file](../learn/4-where-state-lives.md) and removes the goal file.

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

```text
/zen add a --json flag to tally.
```

## What you should see

1. **A proposal.** One message with the goal, numbered promises that each end in a check command, what stays out, and the plan. It asks what the JSON looks like, since that is a new public interface. It edits nothing yet.
2. **Your yes.** Answer the open question with the shape the check below tests:

   ```text
   Yes. With --json, print one JSON object: {"total":6,"words":{"be":2,"to":2,"not":1,"or":1}}. Without --json, the output stays as it is.
   ```

3. **A branch with `.work/goal.md`.** Your words are quoted under Receipts, with the commit they answered. The promises are checks that fail first; the agent runs them before building.
4. **The build.** Plan steps get ticked as their checks pass. `## Where it stands` in the goal file changes after each step.
5. **A result.** It leads with what you can now see (the command and its JSON output), then each promise with its evidence and what that evidence cannot show. It stops for your second yes.
6. **After your yes, the close.** A `lineage/<date>-<branch>.md` file appears and `.work/goal.md` is gone. The merge stays yours.

To see the state live in git, close the session after step 3 and start a new one in the same folder. Ask it to pick up the open generation. It reads `.work/goal.md` from git and resumes at the next open step.

A [review](../learn/6-delegates-and-reviews.md) by another model family may run before the result. [L4](./l4-delegates-and-a-review.md) is about that.

## Check

Run it on the generation's branch (the lead names it), or on `main` after you merged:

```bash
bash "$ZEN"/docs/sample/exercises/l3/check.sh
ls lineage .work
```

The check passes when `--json` prints that object for the same input, with the flag before or after the file name, the text output is unchanged, `--json` alone exits 2, `tally.test.mjs` mentions JSON, and `node --test` passes. It fails on the sample as handed out, because tally has no `--json`. The check cannot see the process. `ls` shows it: one lineage file and no `goal.md`.

Next: [L4 Workers and a review](./l4-delegates-and-a-review.md).
