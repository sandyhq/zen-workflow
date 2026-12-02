---
name: fix-merge-conflicts
description: Resolve merge conflicts non-interactively, validate build and tests, and finalize conflict resolution. Use when you need to resolve an in-progress git merge or rebase conflict.
---

# Fix merge conflicts

## Trigger

Branch has unresolved merge conflicts and needs a reliable path to a buildable state.

## What it does

The skill works through an in-progress git merge or rebase, hunk by hunk, then runs the project's own checks and finishes the operation with a commit.

It refuses to treat a conflict as a text problem. Before touching a hunk it traces each side back to its **[primary source](https://www.aihero.dev/ai-coding-dictionary/primary-source)** (the commit message, the PR, the original issue), so it is choosing between two intents rather than between two blocks of text, and it preserves both wherever they are compatible. Where they are not, it picks the side matching the merge's stated goal and names the trade-off. It invents no new behaviour to hide a clash, and it never uses `--abort`. It always takes the merge to a finished commit.

Provenance: the primary-source steps come from Matt Pocock's `resolving-merge-conflicts`, a skill his plugin removed in v1.3.0 in favour of an agent that works through a conflict without one. Zen keeps them here, in one skill with its own conflict workflow below.

## When to reach for it

Type `/fix-merge-conflicts`, or the agent reaches for it when a task fits. Reach for it when git has already stopped on conflicts it could not resolve itself. It is scoped to the conflict in front of you, not to anything either side of it:

| Your situation | Skill |
| --- | --- |
| Mid-merge or mid-rebase, conflict markers in the tree | This one |
| Merge finished, something now misbehaves for reasons you can't see | the [Bug fix playbook](../zen/playbooks/bug-fix.md) |
| Planning how to slice work so branches collide less | Neither: see the parallel-work question below |

## Workflow

1. Detect all conflicting files from git status and conflict markers. See the current state of the merge/rebase: check git history, and the conflicting files.
2. **Find the primary sources** for each conflict. Understand deeply why each change was made, and what the original intent was. Read the commit messages, check the PRs, check original issues/tickets. A worker's change has its intent in the worker's last reply and its commit messages.
3. Resolve each conflict with minimal, correctness-first edits. **Resolve each hunk.** Preserve both intents where possible. Where incompatible, pick the one matching the merge's stated goal and note the trade-off. Do **not** invent new behaviour. Always resolve; never `--abort`.
4. Prefer preserving both sides when safe. Otherwise, choose the variant that compiles and keeps public behavior stable.
5. Regenerate lockfiles with package manager tools instead of hand-editing.
6. Discover the project's **automated checks** and run them, typically typecheck, then tests, then format. Run compile, lint, and the tests that cover the changed code. Fix anything the merge broke.
7. Stage resolved files and summarize key decisions. **Finish the merge/rebase.** Stage everything and commit. If rebasing, continue the rebase process until all commits are rebased.

## Primary sources over `ours` and `theirs`

The skill exists to prevent resolving by flag: `--ours`, `--theirs`, or hand-deleting whichever block looks less important, so the markers go away and the build compiles. That resolution can be syntactically perfect and still silently drop a change somebody made on purpose.

You cannot preserve an intent you have not read. So the work starts in the history (commits, PRs, [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket)) and only then moves to the diff. The check step exists for the same reason. The skill finds the repo's own [automated checks](https://www.aihero.dev/ai-coding-dictionary/automated-check) and runs them before committing, because a merge is the easiest place in git to produce code that satisfies both branches and passes neither's tests.

## Guardrails

- Keep changes minimal and readable.
- Do not leave conflict markers in any file.
- Avoid broad refactors while resolving conflicts.
- Do not push or tag during conflict resolution.

## Output

- Files resolved
- Notable resolution choices
- Build/test outcome

## Common questions

**The agent already resolves conflicts pretty well on its own. Why does this need a skill?**

The added value is the "find the primary sources" and "run feedback loops" steps, which you otherwise have to prompt by hand every time. An unprompted agent will usually produce a plausible resolution from the diff alone and stop there. The skill's value is the two steps it will not let the agent skip: reading why each side exists, and running the checks afterwards. That is a small gain over a good [model](https://www.aihero.dev/ai-coding-dictionary/model), and that is intended. At least one reader has predicted this is a whole skill that becomes a no-op as models improve.

**Should I keep parallel agents off the same files to avoid conflicts in the first place?**

Mostly no. Zoning files off between parallel tasks costs more than it saves, because agents are good enough at merge conflicts that the tradeoff is not as harsh as it looks. The one piece of discipline worth keeping is to do large refactors first. A large rename landing after ten branches have forked off it is the case that stays expensive.

One caveat from a user report on parallel worktrees: when sibling [sessions](https://www.aihero.dev/ai-coding-dictionary/session) each build a ticket in their own tree, the merge back is best done by the session that wrote the change, because it is the one that already knows the intent. If one agent resolves everybody's conflicts at the end, it loses the [context](https://www.aihero.dev/ai-coding-dictionary/context) that step 2 of this skill must then rebuild. In a generation the lead merges each worker's branch ([Generation](../zen/playbooks/generation.md) step 4), so the lead rebuilds that context from the worker's last reply and commit messages; [merge-generations](../zen/playbooks/merge-generations.md) covers the case where the base moved.

**Why never `--abort`?**

Aborting throws away the resolution work and returns you to the same conflict, unchanged, the next time you try. The skill is written for the case where the merge is going to happen. If you have decided it should not happen, that is a decision to make before invoking, not a branch inside the loop.

## It's working if

- The agent quotes commit messages, PRs or issues at you while resolving, not just diff hunks.
- Every hunk ends up with both sides' behaviour, or with an explicit note naming what was dropped and why.
- Nothing appears in the result that was on neither branch.
- The agent found typecheck, tests and format and ran them green *before* the commit, not after you noticed something broken.
- You end on a clean tree with the operation completed, including every remaining commit in a multi-commit rebase.

## Where it fits

A reach-for-it-anytime standalone with no dependencies on any other skill: it starts when git stalls and ends when the tree is clean and committed. Its only real neighbour is the [Bug fix playbook](../zen/playbooks/bug-fix.md), which takes over at the point where a merge resolved cleanly but the merged code misbehaves: a diagnosis problem, not a conflict one. It is outside the main idea-to-ship flow, so [zen-help](../zen-help/SKILL.md) is the map for what runs before and after it.
