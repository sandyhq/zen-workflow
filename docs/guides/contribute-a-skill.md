---
title: "Contribute a skill"
---

# Contribute a skill

A zen skill is one folder in `plugins/zen/skills/`. Adding one takes the folder, a line in the docs' phase map, a regenerated reference, and the checks below. The rules for this repository are in its `AGENTS.md`.

## The folder

```text
plugins/zen/skills/<name>/
  SKILL.md          frontmatter, glossary and the contract (at most 60 lines)
  references/       procedure.md and detail the skill reads on demand (optional)
  scripts/          tools the skill runs (optional)
  assets/           material the skill copies into its output (optional)
```

Which file holds what, and the templates for an action skill, a principle, a lens and a wrapper, are in the [skill-grammar package anatomy](https://github.com/sandyhq/zen/blob/main/plugins/zen/skills/skill-grammar/references/anatomy.md).

Edit files in `plugins/zen/skills/`. `.agents/skills` is a link to that folder; never edit through the link.

Both runtimes load the same folder. The Claude Code plugin is `plugins/zen`; Pi loads the skills through the `pi` field in `package.json`. A skill names Claude Code tools. On Pi, `zen/references/pi-tools.md` maps them, so a skill file carries no Pi line of its own. Write for Claude Code and Pi only: add no mapping or text for any other runtime.

## Frontmatter

```yaml
---
name: tally-rules
description: "Rules for changing tally, the word-count CLI. Use when you edit tally.mjs, its tests, or its output format."
---
```

- `name` equals the folder name.
- `description` says what the skill does and when to load it, with the words the owner would type. The model reads only this line to decide.
- A `principle-*` skill also sets `disable-model-invocation: true`. zen reads principles by path; the model never invokes them. Other skills that only you should start, such as [`to-questionnaire`](../reference/skills/to-questionnaire.md), set it too.

Pi lists every skill that does not set `disable-model-invocation`, and only those. Today that is 56 of 83.

An archived upstream `SKILL.md` kept under a skill's `references/` is renamed `<name>-SKILL.md`, so no loader mistakes it for a skill of its own.

## Write it

Ask [`skill-grammar`](../reference/skills/skill-grammar.md) to create it, or let the [Authoring a skill](../reference/playbooks.md#authoring-a-skill) playbook run it. It interviews you, writes the skill locally once you confirm, and tries it; no pull request or global install is part of it. The package check list is in its [anatomy](https://github.com/sandyhq/zen/blob/main/plugins/zen/skills/skill-grammar/references/anatomy.md#verify-the-package). Write the prose with [`technical-writing`](../reference/skills/technical-writing.md) and [`unslop`](../reference/skills/unslop.md). Keep only prose that changes a decision. Link to other skills by path; don't restate them.

In Pi, type `/skill:skill-grammar` followed by your brief to start the interview explicitly. Listing a skill with `--skill` makes it available; it does not guarantee that a plain-language request loads it.

When you fold in someone else's skills, loss checks show that nothing was dropped, not that the imported text obeys zen's rules. Have a reviewer of another [model family](../learn/6-delegates-and-reviews.md) read the fold against `zen/references/layout.md` and `zen/playbooks/generation.md`. The [case study](./case-study-matt-pocock-fold.md) shows why.

## Wire it into the docs

1. Give the skill a [phase](../learn/9-the-map.md) and a one-line job in `docs/reference/phases.json`:

   ```json
   "tally-rules": { "phase": "build", "job": "Apply tally's rules while you change it" }
   ```

   Principles need no entry; they are listed on their own page.
2. Regenerate the reference pages, the playbook and principle pages, and the map:

   ```bash
   node docs/tools/docs.mjs gen
   ```

   Never edit a generated page by hand. The map's block in [Choose the right skill](./choose-the-right-skill.md) sits between `<!-- gen:map -->` markers.
3. If the skill adds a route to [`zen-help`](../reference/skills/zen-help.md), add it to `zen-help/references/flows.md` and run `gen` again.

## Checks before a pull request

No CI runs these. Run them yourself and quote their last lines in the pull request.

| Check | Command | Fails when |
|---|---|---|
| Docs true to the skills | `node docs/tools/docs.mjs check` | a link or anchor breaks, a generated page drifts from the frontmatter, a skill has no phase, a Learn page uses a term before it is taught, or a page is still a stub |
| The checker itself | `node docs/tools/docs.mjs selftest` | breaking a copy of the docs once per rule does not make `check` fail |
| Site builds | `pnpm -C docs install --frozen-lockfile`, `pnpm -C docs run build`, then `node docs/tools/docs.mjs built docs/.vitepress/dist` | the build fails or a page of the site map has no HTML |
| Pi loads it | `pi -p --mode json -ne -ns --skill plugins/zen/skills "reply ok"`, then read the skill names in the system message | Pi lists a skill that sets `disable-model-invocation`, or misses one that doesn't |

Run `selftest` only if you changed `docs.mjs`. A generation in this repository may add its own scripts under `.work/checks/`; they exist only while that generation is open, and the close removes them.

## Try it

```text
/zen add a skill that checks a changelog entry exists for every user-facing change
```

On Claude Code: type `/zen:zen` in place of `/zen`.
On Pi: type `/skill:zen` in place of `/zen`.

zen routes it to the Authoring a skill playbook and asks its questions in one proposal.
