---
name: zen-setup
description: Configure which models zen uses per role. Detects available models and writes the current runtime's override sheet, and offers the issue-tracker setup. Use for /zen-setup, "configure zen models", changing zen's model choices, or setting up an issue tracker, triage labels and domain docs for a repo.
---

# Setup zen

Write the current runtime's per-role model override sheet. Each zen skill names a default model inline; the override sheet adapts those defaults to the models you actually have access to.

On Pi, read [Pi setup](references/runtimes.md) first. Its table gives the sheet path, how the sheet loads, and how to list models, and its Pi section says which steps change. The rest of this file describes Claude Code.

On Claude Code the config directory is `$CLAUDE_CONFIG_DIR` when that variable is set and `~/.claude` otherwise. This skill calls it `<config>`, and the user sheet is `<config>/zen-models.md`. A project sheet, `.claude/zen-models.md` at the repository root (`git rev-parse --show-toplevel`; outside a repository, the directory Claude Code starts in), is committed with the repository and replaces the user sheet in that project. The model rows defer to it through the line step 5 writes under its heading, so a hand-written project sheet needs that line too. Claude Code loads the sheet only through an explicit include: the owner adds a line to `<config>/CLAUDE.md` such as:

```text
@<config>/zen-models.md
```

with `<config>` written as the resolved path, so the file is loaded as context for every session. A project sheet loads from `@.claude/zen-models.md` in the `CLAUDE.md` at the repository root.

## Steps

### 1. Detect available models

Enumerate the model names the `Agent` tool's `model` parameter accepts in this session. That is the dependable source. On Claude Code they are the family names listed in [Models](#models) below, each running that family's current model, and a full model ID is rejected. The default panel is listed there too. The panel is chosen for cross-family diversity. Ask the owner to confirm or paste any additional slugs they want available. Never write a real slug you have not confirmed is available. The aliases `inherit-parent` and `auto` are always valid even though they are not detected slugs. Both mean the role runs on the lead session's model, which the `Agent` call expresses by omitting `model`.

### 2. Load current state

On Claude Code and Pi, first ask whether to configure the user sheet, for every project, or the project sheet, for this repository on any machine. The rest of the steps use the chosen sheet.

The default role-to-model mapping is the rule shape shown in the Write the override sheet step below. If the current runtime's sheet already exists, read it and treat its values as the current choices. Otherwise start from those defaults. A line whose role is not in that shape, such as `how critics`, `architect runners`, `reflect tooling`, or `why investigators`, is from a retired role. Drop it, and drop a `session hook` line too: no zen hook ships. An older sheet may name full model IDs that start with `claude-`, which the `Agent` tool rejects. Replace each with its family name, the word after `claude-`.

### 3. Map and confirm

Show every role with its current model, marking any real slug not in the detected set as needing a choice. Also list each line step 2 dropped or rewrote. Ask whether to accept as-is or change specific roles, offering the detected models plus `inherit-parent` and `auto` as the options. Prefer `AskUserQuestion` over free text. For panel roles (arena runners, interrogate reviewers) the value is a list, and one subagent runs per entry, alias entries included, so the list length sets the count. `arena cross-judge pool` is also a list, but Arena runs one judge. It tries only values from a family other than the lead's, in list order, so order it by preference. An `inherit-parent` or `auto` value never judges. `swarm workers` is the default model for every worker unless a race or comparison assigns another model per arm.

Then ask for the default reasoning effort, the `default effort` line. It is `session`, which keeps the lead session's effort, or one of the levels in [Models](#models). Start from the default listed there. Every role value without a suffix runs at it. Then ask whether any role should run at another level. A role value may carry one after its slug, as in `<slug> @xhigh`; panel entries take their own, as in `<slug> @xhigh, <slug> @max`. Each level is passed as the dispatch's effort, so the choice holds without changing the session. Leave the suffix off for the default effort.

Then ask for the default scope and the default assurance, the `default scope` and `default assurance` lines: the levels a run with no owner watching works at ([scope.md](../zen/references/scope.md)). Recommend the Models section's defaults.

### 4. Validate

Every real slug written must be in the detected set. `inherit-parent` and `auto` always pass. Validate the slug without any `@<level>` suffix, and the level against the effort levels in [Models](#models). Validate the default scope and assurance against the levels in [scope.md](../zen/references/scope.md). The `default effort` value is one of those levels or `session`. If a chosen real slug or level is not available, stop and ask again.

### 5. Write the override sheet

Write the current runtime's sheet with the shape below. Overwrite the whole file so re-runs stay idempotent. A project sheet also gets this line under its heading, so a session that loads both sheets knows which one counts: `This project's sheet. In this repository it replaces the user's zen-models.md; ignore that sheet's lines.`

```markdown
# zen model configuration

Per-role model overrides for zen skills. Each zen SKILL.md names its defaults in a Models section; the values here override those defaults. Delete a line to fall back to the skill default. A value of `inherit-parent` or `auto` runs that role on the parent session's model (the `Agent` call omits `model`); an alias entry in a panel list still counts toward that panel's fan-out. A model may carry a reasoning effort, as in `opus @xhigh` (levels: low, medium, high, xhigh, max); the role's subagent then runs at that level, each entry of a panel list on its own. `default effort` sets the level for a value without one; `session` keeps the parent session's effort. `default scope` and `default assurance` set the levels for a run with no owner watching; delete a line and that level falls back on its own: scope to minimal, assurance to standard.

feature, refactoring: sonnet
bug-fix: opus
perf-issue: opus
hillclimb: opus
judgment and prose: opus
strongest judgment: fable
arena runners: opus, fable, sonnet, haiku
arena cross-judge pool: opus, fable, sonnet, haiku
swarm workers: opus
interrogate reviewers: opus, fable, sonnet, haiku
thermos reviewers: opus
no-comments reviewer: opus

default effort: session
default scope: minimal
default assurance: standard
```

### 6. Wire it in

On Claude Code, if `<config>/CLAUDE.md` does not already include `<config>/zen-models.md`, append an `@` line naming the sheet's resolved path, such as `@~/.claude/zen-models.md`, so the model rows load on every session. For a project sheet, append `@.claude/zen-models.md` to the `CLAUDE.md` at the repository root instead, if it is not there, and tell the owner to commit both files.

### 7. Confirm

Tell the owner where the override was written and how its model rows load. Re-running this skill updates the override sheet.

### 8. Offer a verification skill (optional)

Check whether the project has a way to drive the real app for proof (a project `verify` or `verify-*` skill, or an existing harness). If not, offer once: "want a project-local verification skill, so agents can drive the app the way a user does and verify changes work? I can generate one with /create-verification-skill." On yes, invoke [`/create-verification-skill`](../create-verification-skill/SKILL.md). On no, move on without pushing.

### 9. Offer a formal verification skill (optional)

Check whether the project already has a formal verification skill (a project skill that runs a model checker, a proof, or another verifier against the code). If not, offer once: "want a formal verification skill, so agents can prove a key property of your code holds in every case in scope, not only the cases tests reach? I can generate one with /create-formal-verification-skill." On yes, invoke [`/create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md). On no, move on without pushing.

### 10. Offer the tracker setup (optional)

Check whether the repository has `docs/agents/issue-tracker.md`. If not, offer once: "want your issue tracker, triage labels and domain-doc layout recorded for this repo, so zen can mirror its backlog and plan steps to GitHub, GitLab or another tracker? `.work/` stays the home of the work either way." On yes, run the [tracker setup](references/tracker-setup.md); [Layout](../zen/references/layout.md#issue-tracker-and-domain-docs) says what it writes. On no, move on without pushing.

## Models

- Available Claude models: `opus`, `fable`, `sonnet`, `haiku`
- Default panel: `opus`, `fable`, `sonnet`, `haiku`
- Reasoning effort levels: `low`, `medium`, `high`, `xhigh`, `max`
- Default reasoning effort: `session`
- Default scope: `minimal`; default assurance: `standard`
- Single-role default: `opus`
