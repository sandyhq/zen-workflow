---
title: "Models and cost"
---

# Models and cost

zen picks a model per role, not per session. Each role has a default; your model sheet overrides it. Cost grows with the number of subagents a run starts, and the panels start the most.

## Roles and their defaults

For zen's workflow roles, see [zen's model defaults](https://github.com/sandyhq/zen/blob/main/plugins/zen/skills/zen/references/models.md). Other skills list their defaults in their Models section. Use [`zen-setup`](../reference/skills/zen-setup.md) to write `zen-models.md`. Each role you set in that sheet overrides its default.

| Role | Default | Used by |
|---|---|---|
| feature, refactoring | `sonnet` | Feature and Refactoring [playbooks](../learn/8-the-layers.md) |
| bug-fix | `opus` | Bug fix |
| perf-issue | `opus` | Perf issue |
| hillclimb | `opus` | Hillclimb |
| judgment and prose | `opus` | prose and judgment calls |
| strongest judgment | `fable` | only when you named it for the task, or two xhigh runs on the task's own role model failed their check |
| swarm workers | `opus` | [`swarm`](../reference/skills/swarm.md) workers, trivial mechanical edits, and every verification run |
| arena runners | `opus`, `fable`, `sonnet`, `haiku` | [`arena`](../reference/skills/arena.md): one candidate per entry |
| arena cross-judge pool | `opus`, `fable`, `sonnet`, `haiku` | arena's one judge: the first entry, in list order, of another family than your session's |
| interrogate reviewers | `opus`, `fable`, `sonnet`, `haiku` | [`interrogate`](../reference/skills/interrogate.md): one adversary per entry |
| thermos reviewers | `opus`, unless a Claude model wrote the diff | [`thermos`](../reference/skills/thermos.md): two Standards reviewers, plus a Spec reviewer when the goal has a spec |
| no-comments reviewer | `opus` | [`no-comments`](../reference/skills/no-comments.md) |

A value of `inherit-parent` or `auto` runs the role on your session's model.

## Reasoning effort

The levels are `low`, `medium`, `high`, `xhigh` and `max`. The sheet's `default effort` line is `session` by default, which keeps your session's effort. A role can carry its own level, as in `bug-fix: opus @xhigh`.

zen then adjusts per job: one step up, to at most xhigh, for the hardest work; one step down for judgment; two or more steps down for routine work. Panel seats keep their listed level. No role runs above xhigh unless your sheet sets it.

## Review crosses families

A [review](../learn/6-delegates-and-reviews.md) is read by a model of another [model family](../learn/6-delegates-and-reviews.md) than the author's. `thermos` picks each seat by who wrote the diff, so its `opus` default holds only for a diff that a Claude model did not write. For a diff Claude wrote, you need a model of another family, such as GPT. Without one the gate stays closed: zen records `BLOCKED: independent review` and does not call the work merge-ready.

So a working setup for [generations](../learn/3-the-generation.md) has at least two families you can run.

## What a run costs

The repository gives no prices. It gives counts, and the count of subagents drives cost:

| Step | Subagents with the defaults |
|---|---|
| `arena` | 4 runners and 1 judge |
| `interrogate` | 4 reviewers |
| `thermos` | 2 Standards reviewers, plus 1 Spec reviewer when a spec exists |
| `swarm` | one worker per slice you ask for |
| A generation's build | one [worker](../learn/6-delegates-and-reviews.md) per [AFK](../learn/5-the-plan-as-a-task-graph.md) step on the [frontier](../learn/5-the-plan-as-a-task-graph.md) |

A panel's list length sets its count, aliases included. To spend less:

- Shorten the panel lists with `zen-setup`, for example `interrogate reviewers: opus, sonnet`.
- Set routine roles to `sonnet` or `haiku`, or lower their effort.
- Use the [light path](../learn/3-the-generation.md) for small planned work. It has no review round and no lineage file.

The review and the cold trial are where zen catches what tests miss. Cutting them changes what "done" means, not only the bill.

## On Pi

Skills name models by the aliases above. On Pi each alias resolves to a Pi model ID by the provider of your session's model:

| Alias | `anthropic` | `openai-codex` |
|---|---|---|
| `opus` | `anthropic/claude-opus-5-5` | `openai-codex/gpt-6.1-sol` (`gpt-6.2-sol` when listed) |
| `fable` | `anthropic/claude-fable-5-2` | `openai-codex/gpt-6-astra` (`gpt-6.2-astra` when listed) |
| `sonnet` | `anthropic/claude-sonnet-5-5` | `openai-codex/gpt-6.1-sol` (`gpt-6.2-sol` when listed) |
| `haiku` | `anthropic/claude-haiku-5-5` | `openai-codex/gpt-6-luna` |

The `openai` provider uses the same IDs as `openai-codex`. A `pi models: opus=<provider/id>, sonnet=<provider/id>` line in the sheet points an alias at any model you have.

Pi bills Claude models per token, as extra usage, even on a Claude subscription. Each multi-model panel multiplies that cost.

A panel stays diverse only while its aliases resolve to different models. With one family only, zen varies the effort instead and says in the verdict that diversity was reduced.

## Try it

```text
/zen-setup
```

On Claude Code: type `/zen:zen-setup`. It lists the models the `Agent` tool accepts.
On Pi: type `/skill:zen-setup`. It lists models with `pi --list-models`.

[Customize zen](./customize-zen.md) says where the sheet is saved and how it loads.
