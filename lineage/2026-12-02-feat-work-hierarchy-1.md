# zen plans work as Project, Initiative, Epic, Story, Task and Subtask: tickets in git

Branch: feat/work-hierarchy-1
Base: feat/scope-assurance
Head: dc92e7c0447f02b56130a5cb2785e7e26b3a36be
Date: 2026-12-02
Evidence: none

## Stories

### S1 Stories with Given/When/Then

As the owner, I want each story in goal.md written with its acceptance criteria in Given/When/Then, each ending in its check, so that zen builds exactly what I asked and proves it per story.

1. Given the goal template, when an agent frames a goal, then it writes `## Stories` with `### S<n>` stories in place of User Stories and Done when, and each criterion ends in `— check:` or `— owner:` — check: `node .work/checks/stories.mjs template` — result: not checked
2. Given a goal with stories, when `generation.mjs check` runs, then it reports each story with its criteria and exits 1 when one fails; it runs nothing and exits 2 on a repeated story id, a story without criteria or a criterion not in Given/When/Then, and status then does not say pass; an older goal with `## Done when` still runs, `01.` read as 1 — check: `node .work/checks/stories.mjs check` — result: not checked

### S2 Tasks belong to stories

As the owner, I want each plan step to name the story it serves, so that no task is built that no story asked for and no story is left without a task.

1. Given a goal with stories, when `generation.mjs status` runs, then it warns about each task without a story, each task naming a story goal.md lacks and each story without a task, and stays quiet when every link holds — check: `node .work/checks/story-links.mjs` — result: not checked

### S5 Local tickets

As the owner, I want goal.md and the backlog notes to be the tickets when there is no tracker, so that I see the whole plan as one tree without leaving git.

1. Given a goal with stories, tasks, subtasks and backlog notes with a Type: line, when `generation.mjs tree` runs, then it prints Project, Initiative, Epic, each story with its tasks and subtasks, the tasks without a story, and the notes not planned yet — check: `node .work/checks/tree.mjs` — result: not checked
2. Given this goal, when the owner reads `generation.mjs tree`, then it shows the plan the way the owner thinks about it — owner: reads the tree of this branch in the result — result: for the owner
3. Given a task whose `story:` names every story of the goal, when `generation.mjs tree` runs, then it prints that task once, directly under the epic and above the stories, and under no story — check: `node .work/checks/tree.mjs` — result: not checked

### S7 Nothing else breaks

As the owner, I want the docs site and the script tests to stay green, so that the new format breaks nothing that worked (these pass before the work; they guard what it must keep).

1. Given the changed skills, when the docs generator and its check run, then the site stays true to the skills — check: `node docs/tools/docs.mjs check` — result: not checked
2. Given the changed skills, when the runtime check runs, then no other runtime crept in — check: `bash docs/tools/runtimes.sh` — result: not checked
3. Given the changed script, when its unit tests run, then they pass — check: `cd plugins/zen/skills/zen/scripts && bun test generation` — result: not checked

## Plan

- [x] 1. Frame: goal.md, the checks under .work/checks, each failing at the base — story: S1, S2, S5, S7 — lead — Generation step 2 — files: .work/** — blocked by: none — AFK
- [x] 2. Stories in goal.md: parse `## Stories`, criteria as promises S<n>.<k>, refuse unusable stories, check and lineage report per story, the goal template — story: S1 — lead — Feature — files: plugins/zen/skills/zen/scripts/**, plugins/zen/skills/zen/references/goal-template.md — blocked by: 1 — AFK
- [x] 3. Tasks link to stories: the `story:` field, subtasks under a step, the warnings in status — story: S2 — lead — Feature — files: plugins/zen/skills/zen/scripts/**, plugins/zen/skills/zen/references/goal-template.md — blocked by: 2 — AFK
- [x] 4. Local tickets: the tree command, the Type: line in a backlog note — story: S5 — lead — Feature — files: plugins/zen/skills/zen/scripts/**, plugins/zen/skills/note/SKILL.md, plugins/zen/skills/zen/references/tracker/issue-tracker-local.md — blocked by: 3 — AFK
- [x] 5. Pages the change makes false: the hierarchy in layout.md, the Done when references (generation.md, thermos, grill, refactoring plan), the docs site — story: S1, S7 — lead — Feature — files: plugins/zen/skills/zen/references/layout.md, plugins/zen/skills/zen/playbooks/generation.md, plugins/zen/skills/zen/references/refactoring/plan.md, plugins/zen/skills/thermos/**, plugins/zen/skills/grill/SKILL.md, docs/** — blocked by: 2, 3, 4 — AFK
- [x] 7. (mine) Tree: a task that serves every story prints once, under the epic — story: S5 — delegate pi anthropic/claude-sonnet-5-5 high — Feature — files: plugins/zen/skills/zen/scripts/**, .work/** — blocked by: 4 — AFK
- [x] 6. Review: thermos by openai-codex/gpt-6.2-sol high (the author is Claude), run by the initiative's lead — story: S1, S2, S5, S7 — Generation step 6 — files: .work/** — blocked by: 5 — AFK

## Receipts

- yes to the proposal at 4b73086: owner, 2026-12-02: "Source of truth: git; Acceptance criteria and promises: merge; Delivery: two" (this branch is part 1 of that delivery)
- yes to the change at 427bf09: owner, 2026-12-03, S5.3 and step 7 (mine), after the lead's example of a tree with Frame and Review once under the epic: "Ah, das mit dem Tree ist eigentlich cool. Das ist mega cool. Ja, mach das"
- yes to the result at fdb6937: owner, 2026-12-03, after the lead reported every story check passing and the GPT review fixes verified: "just merge everything / i dont want to wait anymore"

## Where it stood at the close

Steps 1 to 5 done, with the fixes from the first review (GPT, chat aea69bfc) folded in; step 6 (review) is the initiative's lead's. Split from feat/work-hierarchy (the reviewed state, kept as is) on the lead's order of 2026-12-02: this branch never imports the mirror. Every story check passes; S5.2 is for the owner (reads the tree).

## Lessons

- The fake gh and glab accept only flags the installed CLIs list; no real tracker was written, so the mirror is unproven against a live GitHub or GitLab.
