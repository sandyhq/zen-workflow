---
title: "Customize zen"
---

# Customize zen

You change zen's behavior in your own files, never in the installed [skills](../learn/1-tasks-and-checks.md). There are five places, from the smallest change to the largest.

| You want to change | Put it in | Made by |
|---|---|---|
| Which model runs each role | the model sheet, `zen-models.md` | [`zen-setup`](../reference/skills/zen-setup.md) |
| A rule agents keep breaking | `AGENTS.md`, as a [lesson](../learn/7-result-and-close.md) with its check | [`correct`](../reference/skills/correct.md), or a generation's close |
| The steps of a playbook in one repository | `.agents/playbooks/<name>.md` | you |
| How agents drive your app | a project-local skill | [`create-verification-skill`](../reference/skills/create-verification-skill.md) |
| How agents work for you, everywhere | your own skill or [principle](../learn/8-the-layers.md) | [`automate-me`](../reference/skills/automate-me.md), or by hand |

## The model sheet

Run `/zen-setup`. It asks whether to write the user sheet, for every project, or the project sheet, for this repository on any machine. It lists the models you can run, shows each role with its current model, and asks for a default effort and for the default scope and assurance, the levels a run with no owner watching works at. It overwrites the whole file each time, so a rerun is safe.

On Claude Code: the user sheet is `~/.claude/zen-models.md` (or under `$CLAUDE_CONFIG_DIR`), loaded by an `@` line in your `CLAUDE.md` that `zen-setup` adds.
On Pi: the user sheet is `zen-models.md` in `~/.pi/agent` (or `$PI_CODING_AGENT_DIR`). Pi has no include syntax, so `zen-setup` adds a line to `AGENTS.md` that tells the agent to read it.

A project sheet is `.claude/zen-models.md` at the repository root on both runtimes, and it replaces the user sheet in that project. Commit it. A project sheet that Pi users share needs its own `pi models:` line.

[Models and cost](./models-and-cost.md) lists the roles and their defaults. `zen-setup` also offers a verification skill, a formal verification skill, and an issue-tracker mirror. `.work/` stays the home of the work either way.

## Lessons in AGENTS.md

A [lesson](../learn/7-result-and-close.md) is a rule with the check that guards it, kept in the Lessons section of `AGENTS.md`. A generation's close writes lessons there, and [`correct`](../reference/skills/correct.md) adds a rule table that pairs each rule with what enforces it. `generation.mjs check` runs each lesson's `— check:` command and lists the failures.

Write a lesson only when the next agent would repeat the mistake without it. Prefer a lint or a test: an agent can skip prose, and nothing fails.

On Pi: nothing is injected into a session. To have zen on for every task, add a standing instruction to `AGENTS.md`, or type `/skill:zen`.

## Project playbooks

A repository can extend a bundled [playbook](../learn/8-the-layers.md) in `.agents/playbooks/<name>.md`. Files in `~/.agents/playbooks/` apply in every repository. The frontmatter names `extends`, the bundled playbooks it builds on, and `when`, the requests it serves. Each change is a list item that starts with `**After**`, `**Before**`, `**Replace**` or `**In**` and quotes the bundled step's own words:

```markdown
---
extends: bug-fix
when: Bugs reported against the billing service.
---

- **After** "Verify on the same surface." run `make billing-e2e` and quote its last line.
```

The example is made up; the quoted step is real text from Bug fix step 4. After a zen upgrade, run `node <plugin>/skills/zen/scripts/check-playbooks.mjs` from the repository root. It fails when a quote no longer matches a step.

## Project-local skills

[`create-verification-skill`](../reference/skills/create-verification-skill.md) writes a `verify` skill that launches your app, drives one feature the way a user does, and captures evidence. It runs the skill once before it hands it over. [`create-formal-verification-skill`](../reference/skills/create-formal-verification-skill.md) does the same for a property tests can't reach, such as a race.

On Claude Code: the skill lands in `.claude/skills/verify/`.
On Pi: write it to `.pi/skills/verify/` or `.agents/skills/verify/`. Pi does not read `.claude/skills/`.

## Your own skill or principle

A skill is a folder with a `SKILL.md`. Its `description` tells the agent when to load it. [`automate-me`](../reference/skills/automate-me.md) mines your recent chats and writes a `<handle>-mode` skill of how you work. [L5 of the ladder](../ladder/l5-your-own-skill.md) walks you through a skill for one repository and its check.

A principle is a skill with `disable-model-invocation: true`. The model never loads it on its own. Other skills and `AGENTS.md` cite it by path.

To add a skill to zen itself, read [Contribute a skill](./contribute-a-skill.md).

## Try it

```text
/correct agents in this repo keep running the full test suite when one package changed
```

On Claude Code: type `/zen:correct`.
On Pi: type `/skill:correct`.
