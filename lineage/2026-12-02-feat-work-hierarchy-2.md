# zen mirrors an epic, its stories and tasks to GitHub or GitLab, and reports drift

Branch: feat/work-hierarchy-2
Base: feat/work-hierarchy-1
Head: e218306043b7b9c8a280ebe6fee135d41e9f2c0b
Date: 2026-12-02
Evidence: pass

## Stories

### S3 GitHub mirror

As the owner, I want the epic, its stories and its tasks mirrored to GitHub as sub-issues with type labels and native blocked-by, so that a team or an AFK agent reading GitHub sees the same plan.

1. Given a goal with stories and tasks, when `generation.mjs publish github --repo o/r --dry-run` runs, then it prints the gh commands (every one naming --repo, labels type:epic, type:story, type:task, --parent, --blocked-by, the source footer, no close) and calls no gh; a missing --repo, an unknown or repeated argument, a cycle, an unknown blocker or a goal for another branch sends nothing; without --dry-run the same commands build exactly that tree on a fake gh and commit the record of which issue is which, and a second publish refuses — check: `node .work/checks/publish.mjs github` — result: pass

### S4 GitLab mirror

As the owner, I want the same mirror on GitLab with glab, using what the Free tier has, so that a GitLab project sees the same plan.

1. Given a goal with stories and tasks, when `generation.mjs publish gitlab --dry-run` runs, then it prints the glab commands (every one naming --repo, labelled issues for the epic and the stories, tasks as children of their story, blocked-by as a note, no close) and calls no glab; bad arguments and bad graphs send nothing, as on GitHub; without --dry-run they build exactly that tree on a fake glab and commit the record — check: `node .work/checks/publish.mjs gitlab` — result: pass

### S6 Drift

As the owner, I want an issue edited on the tracker to show up as drift when a session picks up, so that git stays the one source and is never overwritten silently.

1. Given a published mirror, when an issue's title or body is edited on the tracker (its marker removed or only whitespace changed too) or the issue is gone, then `generation.mjs drift` names that issue from the committed record, reading every page, and exits 1, exits 0 when nothing was edited, and leaves goal.md and the work tree unchanged — check: `node .work/checks/drift.mjs` — result: pass

### S7 Nothing else breaks

As the owner, I want the docs site and the script tests to stay green, so that the new format breaks nothing that worked (these pass before the work; they guard what it must keep).

1. Given the changed skills, when the docs generator and its check run, then the site stays true to the skills — check: `node docs/tools/docs.mjs check` — result: pass
2. Given the changed skills, when the runtime check runs, then no other runtime crept in — check: `bash docs/tools/runtimes.sh` — result: pass
3. Given the changed script, when its unit tests run, then they pass — check: `cd plugins/zen/skills/zen/scripts && bun test generation` — result: pass

## Plan

- [x] 1. Frame: goal.md, the checks under .work/checks, each failing at the base — story: S3, S4, S6, S7 — lead — Generation step 2 — files: .work/** — blocked by: none — AFK
- [x] 2. GitHub mirror: publish github, the mirror record, the fake tracker, the seed template's mirror section — story: S3 — lead — Feature — files: plugins/zen/skills/zen/scripts/**, plugins/zen/skills/zen/references/tracker/issue-tracker-github.md — blocked by: 1 — AFK
- [x] 3. GitLab mirror: publish gitlab, the seed template's mirror section — story: S4 — lead — Feature — files: plugins/zen/skills/zen/scripts/**, plugins/zen/skills/zen/references/tracker/issue-tracker-gitlab.md — blocked by: 2 — AFK
- [x] 4. Drift: the drift command, pickup runs it when the repository mirrors — story: S6 — lead — Feature — files: plugins/zen/skills/zen/scripts/**, plugins/zen/skills/zen/playbooks/generation.md — blocked by: 2, 3 — AFK
- [x] 5. Pages the change makes false: the mirror in layout.md, multi-phase-plan publishing, the docs site — story: S7 — lead — Feature — files: plugins/zen/skills/zen/references/layout.md, plugins/zen/skills/zen/playbooks/multi-phase-plan.md, docs/** — blocked by: 2, 3, 4 — AFK
- [x] 6. Review: thermos by openai-codex/gpt-6.2-sol high (the author is Claude), run by the initiative's lead — story: S3, S4, S6, S7 — Generation step 6 — files: .work/** — blocked by: 5 — AFK

## Receipts

- yes to the proposal at 1681157: owner, 2026-12-02: "Source of truth: git; Acceptance criteria and promises: merge; Delivery: two" (this branch is part 2 of that delivery)
- yes to the result at 18941a5: owner, 2026-12-03, after the lead reported every story check passing and the GPT review fixes verified: "just merge everything / i dont want to wait anymore"

## Where it stood at the close

Steps 1 to 5 done, with the fixes from the first review (GPT, chat aea69bfc) folded in; step 6 (review) is the initiative's lead's. Split from feat/work-hierarchy (the reviewed state, kept as is) on the lead's order of 2026-12-02. Every story check passes. Not verified on a live tracker: no real issue may be published, so publish ran only against fixtures/fake-tracker.mjs. Unverified there: the JSON field glab work-items create prints (.iid), and whether GitLab's issues API lists tasks.

## Lessons

- The fake gh and glab accept only flags the installed CLIs list; no real tracker was written, so the mirror is unproven against a live GitHub or GitLab.
