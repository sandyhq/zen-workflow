# Scope and assurance

The owner sets two levels per task. Scope says how much changes. Assurance says how sure we are the change is right. Any scope works with any assurance. This page is the one home of both axes, of the tagged-rule test and of the "Ideas, not built" list. Other pages link here and do not restate it.

## Scope

How much the diff may hold.

### minimal

Only the asked change, in the files it needs, in the patterns the code already uses. No refactor, no new abstraction, no extra feature. Fix what the change breaks wherever the project's tests or the build fail on it: the request is not done with a red build. A break that no test catches goes first in the reply as a risk and into Ideas, not built, and stays unbuilt. Everything else goes into Ideas, not built.

### sensible

Minimal, plus what the change breaks or needs to be mergeable: the callers it breaks, the test that guards the new behaviour, the docs it makes false, each as the [glossary](glossary.md) defines it. Docs elsewhere go under Ideas, not built. Nothing beside the change. It may add a plan step only for what the change breaks, marked `(mine)`.

### broad

Sensible, plus leaving the touched area better. This is how zen worked before the levels. Fix the pattern everywhere, port the change to all consumers, add plan steps of its own, each marked `(mine)`.

## Assurance

How sure the owner wants to be. Assurance sets how heavy the path is. Below certain, whether the work needs a proposal stays with the planned-work rule in [Autonomy](autonomy.md).

### quick

Run the change's own check once. Planned work gets the proposal and the result in the chat, then the change and its own check once. No generation files, no review. The [file list](#the-file-list) and its fence still apply.

### standard

The [Generation playbook](../playbooks/generation.md)'s [light path](../playbooks/generation.md#light-path): the proposal and the result in the chat when the work is planned, the project's tests, and `generation.mjs fence` against the files the proposal named. Work that outgrows one commit goes back to the owner with a recommendation for certain.

### certain

The full generation: the proposal, `goal.md`, `generation.mjs check`, a review by another model family, and for instructions a cold trial. Choosing certain counts as the owner calling the work a generation, so the work is planned work even when nothing else makes it so. `Review: no` is not available at certain.

## The axes are independent

| Pair | What it means |
| --- | --- |
| minimal certain | A tiny diff, checked hard: one line changes, the work gets a proposal, a `goal.md`, a check run and a review. |
| broad quick | A wide diff, checked once: the pattern changes everywhere, and the change's own check runs once. |

## Passing the levels

- Pi: `/skill:zen minimal certain: <task>`.
- Claude Code: `/zen:zen minimal certain: <task>`.
- In any message: a line `Scope: <level>` and a line `Assurance: <level>`.

One axis alone is fine. The other is then asked, with a recommendation.

## When none is given

Before the first edit, ask once per session, in one question with the recommended pair, minimal standard. Phrase it so that a plain yes accepts it. When the work is planned, the question goes into the one proposal: one stop, not two. Later tasks in the same session keep the pair until the owner names another.

Asking is the lead's rule. A worker never asks: without levels in its brief it works at minimal standard.

A question or an investigation builds nothing and asks nothing.

A run with no owner watching uses the `default scope:` and `default assurance:` lines of `zen-models.md`. Each missing line falls back on its own: scope to minimal, assurance to standard.

## The file list

At every level, before the first edit, state the files you will change, in the proposal or the reply. Delete or rewrite no file outside the list. A file you need later joins the list in your reply with the reason; at minimal, only for what turns the project's tests or the build red.

Before the result or final reply, run `generation.mjs fence --base <base> <files…>` with the list (plain `generation.mjs fence` when `goal.md` has `files:`) and quote its output. A red fence counts by assurance:

- Below certain it blocks nothing. The reply opens with each file outside the list and its reason.
- At certain, `generation.mjs check` exits 1 as before: the work is not done until the file is reverted or a yes to the change names it.

## Tagged rules

A rule tagged `(scope: <level>)` does not apply below that level. What it would have done goes into Ideas, not built. The tag covers the rule's own sentence. A sentence after it that starts "Below <level>" or "At <level>" is the counterpart that holds there.

## Ideas, not built

The result or final reply ends with this list, one line per idea. None of it is in the diff. An idea the owner picks becomes a new task.

A step added while building (broad, or sensible for what the change breaks) joins the plan marked `(mine)` and needs a `yes to the change` receipt before the result. The yes to the proposal covers only the steps the proposal lists. Its files fail the fence until that yes, because the fence reads the plan at the last yes. At minimal the agent adds none and lists them as ideas.

## Delegates

A worker's brief names both levels in its first lines, right after the `worker.md` line:

```text
Read <path>/worker.md before anything else.
Scope: <level>
Assurance: <level>
```

The worker builds within them and ends its report with Ideas, not built. It never asks for levels ([When none is given](#when-none-is-given)).
