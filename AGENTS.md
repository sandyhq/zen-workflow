# zen

This repo holds zen's agent skills for Claude Code and Pi, and their docs site in docs/, nothing else. Other runtimes are out of scope: add no mapping or text for them; upstream folds bring such text back, so run `bash docs/tools/runtimes.sh` (it exits 1 and prints each hit). The layout is in README.md.

- A skill is a folder in `plugins/zen/skills/` with a `SKILL.md`; edit it in place (`.agents/skills` is a link, so edit the target, never the link).
- `principle-*` skills set `disable-model-invocation: true`: zen reads them by path, the model never invokes them on its own.
- Pi loads the skills through the `pi` field in `package.json`.
- Folding an upstream skill set in: loss checks (every file has a home, every sentence found) don't show that imported instructions obey zen's rules. Have a reviewer of another model family read the fold against `zen/references/layout.md` and `zen/playbooks/generation.md`, and give parallel delegates one rule per recurring pattern (for example, upstream links) in the brief. Record: `lineage/2026-12-02-feat-mattpocock-fold.md`.
- After changing a skill's frontmatter or zen-help's flows, run `node docs/tools/docs.mjs gen` then `check`.
- The docs workflow deploys with GitHub Actions, so Pages must use the source "GitHub Actions" (`gh api repos/sandyhq/zen-workflow/pages --jq .build_type` prints `workflow`). With "Deploy from a branch", GitHub serves the README through Jekyll: no nav, no search, dead site links. Record: `lineage/2026-12-02-feat-docs-zero-to-fluent.md`.
