---
title: "L4 Workers and a review"
---

# L4 Workers and a review

**Needs:** [Learn 1](../learn/1-tasks-and-checks.md) to [Learn 8](../learn/8-the-layers.md), above all [Learn 5](../learn/5-the-plan-as-a-task-graph.md) and [Learn 6](../learn/6-delegates-and-reviews.md).

## What you learn

- Two [plan steps](../learn/5-the-plan-as-a-task-graph.md) with no [blocking edge](../learn/5-the-plan-as-a-task-graph.md) are both on the [frontier](../learn/5-the-plan-as-a-task-graph.md). Each goes to its own [worker](../learn/6-delegates-and-reviews.md) in its own [worktree](../learn/6-delegates-and-reviews.md).
- The lead merges the branches, and runs each check again on the merged result.
- A [review](../learn/6-delegates-and-reviews.md) comes from a different [model family](../learn/6-delegates-and-reviews.md) than the one that wrote the code.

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
/zen add two flags to tally as independent pieces: --top N prints only the N most frequent words, and --ignore-case counts "The" and "the" as one word. Build each piece in its own worktree in parallel, then have a model of another family review the merged result.
```

## What you should see

1. **A proposal** with two steps, both marked [AFK](../learn/5-the-plan-as-a-task-graph.md), and neither blocks the other. It asks what the total line shows with `--top`, and what a bad `N` does. Answer:

   ```text
   Yes. The total line always counts every word, not only the top N. --top with a missing or non-numeric N prints usage and exits 2. The flags work in any order, before or after the file.
   ```

2. **Two workers at once.** While they run, `git worktree list` shows a second and a third checkout, each on its own branch. A worker commits before its work is reviewed.
3. **Merges.** Both flags change `main` in `tally.mjs`, so the second merge may conflict. The lead resolves it and runs both checks again on the merged branch.
4. **A review.** A reviewer of another family (Claude wrote it, so GPT reviews, or the reverse) reads the whole diff. It reports two axes: Standards (bugs, quality) and Spec (your promises). The result gives every finding a disposition: fixed, noted for later, or rejected with a reason.
5. **A result** as in [L3](./l3-a-full-generation.md).

On Claude Code: the lead starts each worker as a `zen:zen-agent` in its own worktree, and the reviewer as another subagent on a model of the other family.
On Pi: zen delegates through the harness's own delegation tool, if it has one, and otherwise builds the pieces one after another. Then you see no parallel worktrees, but the same plan, merges and check. The review does not degrade: with no delegation tool it stays blocked, and the result says `BLOCKED: independent review`.

If no model of another family is connected, the review stays blocked. The result says `BLOCKED: independent review` and does not pretend. See [models and cost](../guides/models-and-cost.md).

## Check

Run it on the merged branch:

```bash
bash "$ZEN"/docs/sample/exercises/l4/check.sh
```

It passes when `--ignore-case` and `--top N` each work alone and together, in either order, the total counts every word, `--top x` exits 2, the tests mention both flags, and `node --test` passes. It fails on the sample as handed out. It tests the code only. It cannot tell parallel from sequential work, or whether a review happened. The result message is your evidence for both.

Next: [L5 Your own skill](./l5-your-own-skill.md).
