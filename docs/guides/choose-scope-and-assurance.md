---
title: "Choose scope and assurance"
---

# Choose scope and assurance

Every task runs at two levels. The scope level says how much the diff may hold. The assurance level says how sure you want to be that it is right. Pick one of each; any scope goes with any assurance. The rules behind each level live in one place, [`scope.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/references/scope.md); this page helps you pick.

## The nine pairs

| Scope ↓ · Assurance → | `quick`: the change's own check, once | `standard`: the project's tests and the scope fence | `certain`: the full [generation](../learn/3-the-generation.md), always reviewed |
|---|---|---|---|
| `minimal`: only the asked change | a typo, a rename, one flag | most interactive work (the default) | a small change in risky code |
| `sensible`: plus what the change breaks | fix the broken callers, check once | a normal feature in an active repository | a feature other people depend on |
| `broad`: plus leaving the touched area better | a mechanical sweep across the repository | a refactor with tests | how zen worked before the levels |

The scope fence is `generation.mjs fence`: it fails when the branch changes a file the approved plan or the agent's stated file list doesn't name.

## Pass the levels

| Where | How |
|---|---|
| Pi | `/skill:zen minimal certain: rename --foo to --bar in cli.ts` |
| Claude Code | `/zen:zen minimal certain: rename --foo to --bar in cli.ts` |
| Any message | a line `Scope: minimal` and a line `Assurance: certain` |

Give one level alone and the agent asks for the other, with a recommendation.

## When you give none

- In a chat, the agent asks once per session, before the first edit, and recommends `minimal standard`; a plain yes accepts it. For planned work the question goes into the one proposal, so you stop once, not twice. Later tasks in the session keep the pair until you name another.
- A subagent never asks. Without levels in its brief it works at `minimal standard`.
- A run with no one watching reads `default scope:` and `default assurance:` from your model sheet ([Customize zen](./customize-zen.md)). Each missing line falls back on its own: scope to `minimal`, assurance to `standard`.
- A question or an investigation builds nothing, so it asks nothing.

## The file list

At every level the agent states the files it will change before the first edit, and touches no other file without naming it and the reason. Before the result it runs the fence and quotes the output. A red fence blocks nothing below `certain`: the reply opens with each file outside the list and why. At `certain` the work is not done until you reverted that file or said yes to it.

## What a level leaves out

Nothing a level leaves out is dropped silently. The reply ends with **Ideas, not built**, one line per idea, and none of it is in the diff. Pick one and it becomes a new task.

At `sensible` and `broad` the agent may add a plan step while building, marked `(mine)`. That step needs your `yes to the change` before the result, and until then its files fail the scope fence.
