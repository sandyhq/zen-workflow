---
name: zen
description: zen's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and verified work. Use for zen, /zen, or requests to work in this style.
---

# Zen mode

Work the owner's request through the playbook that fits it, and end on the reply that playbook names.

## Before you start

- Bundled skills live at `../<name>/SKILL.md` from this file, so put the absolute path of this `SKILL.md` in every `zen-agent` brief.
- These skills use Claude Code tool names (the `Skill` tool, the `Agent` tool, `AskUserQuestion`) and the Claude model names the `Agent` tool accepts, as each Models section lists them. On Claude Code they work as written. On Pi, read [`references/pi-tools.md`](references/pi-tools.md) for the Pi equivalent of a Claude tool, model, or skill named by these workflows.
- Read [the procedure](references/procedure.md) in full before step 1. Its Non-negotiables hold in every turn. Other skills cite zen's sections by name. They live in [Principles](references/principles.md), [Autonomy](references/autonomy.md) and [Subagents](references/subagents.md).

## Inputs

- `Request`: the owner's message, matched to a playbook in step 2.
- `Scope` and `Assurance` (optional): the levels of [scope.md](references/scope.md). When they are missing, step 1 asks once per session.
- `zen-models.md` (optional): the override sheet. Its role lines override [Models](#models); a role with no line keeps its default.

## Procedure

Follow [procedure](references/procedure.md) step by step.

Gates:
- No levels given: one question with the recommended pair, before the first edit ([scope.md](references/scope.md#when-none-is-given)).
- Planned work: one proposal before any edit, and one result after it ([Autonomy](references/autonomy.md)).
- A step added while building: a `yes to the change` before the result ([scope.md](references/scope.md#ideas-not-built)).
- Irreversible writes: always pause ([Autonomy](references/autonomy.md)).

## Output

The reply, written per step 4 of the procedure, ending with "Ideas, not built". Done when each playbook step in the todolist is done or carries its `skip: <reason>` line.

## Models

Role defaults; this section is their one home. A matching role line in the `zen-models.md` override sheet overrides each at runtime; `/zen-setup` writes it and lists its path per runtime.

- feature, refactoring: `sonnet`
- bug-fix: `opus`
- perf-issue: `opus`
- hillclimb: `opus`
- judgment and prose: `opus`
- strongest judgment: `fable`

## Reasoning effort

A role value in the override sheet may name a reasoning effort after its model, as in `opus @xhigh`. Levels on Claude Code: `low`, `medium`, `high`, `xhigh`, `max`. Which ones apply depends on the model. A value without `@` takes the sheet's `default effort` line, a level or `session`, and `session` when the sheet has no such line. On Claude Code, `session` sets no effort. Strip the suffix before reading the model: `inherit-parent` or `auto` still omits `model` at every level, and a model name is passed as `model`. Pass the level as the dispatch's effort field and keep the `subagent_type` you would otherwise use. That is `effort` on the Claude Code `Agent` call. On Pi, the [Pi mapping](references/pi-tools.md) says what each level and `session` become.
