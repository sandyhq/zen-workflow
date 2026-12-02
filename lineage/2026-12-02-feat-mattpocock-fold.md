# Fold mattpocock/skills into zen so every part fits zen's workflow, with no data loss on either side

Branch: feat/mattpocock-fold
Base: main
Head: 2e5762e44df076e92ee70e8413e98b1cde0efed1
Date: 2026-12-02
Evidence: pass

## Promises

1. Every Matt file at the pin and every file of a removed skill has a row in the manifest under `zen/references/mattpocock/manifest/`: folded (with its zen destinations), verbatim (byte-identical at its destination) or dropped (with a reason) — check: `node .work/checks/manifest.mjs` — result: pass
2. No sentence of Matt's markdown is lost: each unit of a folded source is found at its destinations, or is listed in `zen/references/mattpocock/exceptions/` with a reason — check: `node .work/checks/coverage.mjs matt` — result: pass
3. No sentence of zen is lost: each unit of every zen skill file at d56a531 is still in that file, or is listed with a reason (passes before the work; it guards what zen must keep) — check: `node .work/checks/coverage.mjs zen` — result: pass
4. No duplicates and everything wired in: the skill folders are zen's 74 plus exactly grill, domain-modeling, wizard, to-questionnaire, scaffold-exercises; the playbooks are zen's 24 plus triage and wayfinding; names are unique; every link in a changed file resolves; every added file is reachable by links from `zen` or `zen-help`; the MIT notice ships — check: `node .work/checks/structure.mjs` — result: pass
5. Pi, the real entry point, lists exactly the skills that do not set disable-model-invocation (passes before the work; it guards loading) — check: `node .work/checks/pi-load.mjs` — result: pass
6. The fold reads as one workflow, not two: zen-help's skill map, Generation steps 2 to 6, and three folds (tdd, bug-fix, thermos) name one path for each job — owner: reads those pages and the cold-trial transcript — result: for the owner
7. What was dropped is acceptable: the dropped rows (packaging such as agents/openai.yaml, .changeset, .github, package files, obsidian-vault) — owner: reads the dropped list in the result — result: for the owner

## Plan

- [x] 1. Checks, licence, repo meta: write the checks (done in frame), LICENSE-mattpocock and the NOTICE row, `zen/references/mattpocock/` (Matt's ADRs, invocation rules, writing-docs, out-of-scope records, README, GLOSSARY, SCOPE, CONTRIBUTING, CHANGELOG, CLAUDE/AGENTS) and the dropped packaging rows — lead — Feature — files: zen/references/licenses/*, zen/references/mattpocock/* — check: manifest.mjs lists no missing row from these sources
- [x] 2. Frame skills: new `grill` (grilling, grill-me, grill-with-docs, batch-grill-me) and `domain-modeling` (domain-modeling with ADR and glossary formats, ubiquitous-language) — delegate pi anthropic/claude-opus-5-5 high — Feature — files: grill/, domain-modeling/ — check: coverage.mjs matt has no LOST line for these sources
- [x] 3. Generation and planning: generation.md steps 2, 4, 6 (to-spec, implement-spec frontier, code-review spec axis), goal-template.md (user stories, seams, blocked-by), multi-phase-plan.md (to-tickets, to-issues, to-plan, prd-to-plan), feature.md (implement), layout.md (tracker mirror, setup-matt-pocock-skills), zen-setup (offers the setup), zen/SKILL.md (new playbooks, grill in Frame), principle-migrate-callers-then-delete-legacy-apis (expand-contract) — delegate pi anthropic/claude-opus-5-5 high — Feature — check: as step 2
- [x] 4. Intake: new playbooks triage.md (triage with AGENT-BRIEF and OUT-OF-SCOPE, github-triage, qa, triage-issue) and wayfinding.md (wayfinder); investigation.md (research) — delegate pi anthropic/claude-sonnet-5-5 high — Feature — check: as step 2
- [x] 5. Build: tdd (union, tests.md, mocking.md), bug-fix.md (diagnosing-bugs, hitl script), prototype.md (LOGIC, UI), fix-merge-conflicts (resolving-merge-conflicts) — delegate pi anthropic/claude-sonnet-5-5 high — Feature — check: as step 2
- [x] 6. Design: architect (codebase-design, DEEPENING, DESIGN-IT-TWICE, design-an-interface), refactoring.md (improve-codebase-architecture, HTML-REPORT, request-refactor-plan), arena, typescript-best-practices (setup-ts-deep-modules, migrate-to-shoehorn) — delegate pi anthropic/claude-opus-5-5 high — Feature — check: as step 2
- [x] 7. Review, result, close: thermos (code-review), opening-a-pr.md (pr, CREDITS), reflect and correct (retro, setup-pre-commit, git-guardrails-claude-code), authoring-a-skill.md (writing-for-agents, write-a-skill, writing-great-skills) — delegate pi anthropic/claude-sonnet-5-5 high — Feature — check: as step 2
- [x] 8. Pause and help: pause-safely.md and session-pickup.md (handoff, claude-handoff), zen-help (ask-matt with PHASE-BOUNDARIES, the map of every new piece) — delegate pi anthropic/claude-sonnet-5-5 high — Feature — check: as step 2
- [x] 9. Prose and autonomy: teach (course mode and its format files), bro (wait-what, caveman), how (zoom-out), technical-writing (writing-fragments, writing-shape, writing-beats, perfect-docs, edit-article), autopilot-full.md and autonomous-run.md (chief-of-staff, software-factory, loop-me) — delegate pi anthropic/claude-sonnet-5-5 high — Feature — check: as step 2
- [x] 10. New standalones: wizard (template.sh verbatim), to-questionnaire, scaffold-exercises; shipping.md points to wizard for steps only a human can do — delegate pi anthropic/claude-sonnet-5-5 high — Feature — check: as step 2
- [x] 11. Integrate: merge each delegate branch, run all five checks, settle every exception (each reason read by the lead) — lead — Generation step 4 and 5 — check: all five checks exit 0
- [x] 12. Review: a reviewer of another family (pi openai-codex gpt high) reads the diff against layout.md and zen/SKILL.md; a fresh agent with only the skills runs a cold trial of 10 routing questions against an answer key written before it starts — Generation step 6 — check: every finding has a disposition

## Receipts

- yes to the proposal at f62682e: owner, 2026-12-02: "Steps to carry out: [x] 1 … [x] 12" (all twelve steps of the plan ticked)
- yes to the result at 580692e: owner, 2026-12-02: "What should happen to the branch?: Merge into main and push to origin; The 11 fold/* step branches (all merged)?: Delete them (recommended)"

## Where it stood at the close

Done. All 12 steps merged on feat/mattpocock-fold; the five checks pass. Next: close, merge into main, push main, delete fold/*.

### Step 12: cold trial (Sonnet, high; read only a copy of plugins/zen/skills; key committed at 390e74f)
First picks: 10 of 10 match the key (pass mark 8). Notes and dispositions:
- #8 pause-safely vs note (no tie-break outside a generation): consider. Both pages predate this fold; filed as a backlog note, not changed here.
- #1/#4/#6 playbooks reached only through zen or zen-help, since playbooks have no frontmatter: dismiss. That is zen's design (playbooks are steps inside /zen); zen-help's map and flows.md route them, and the trial reached all of them.
- #7 thermos vs interrogate both trigger on review: dismiss. Predates the fold; thermos names "review a branch" and Generation step 6 names thermos, so the tie-break exists.

### Step 12: review (GPT-6.2 Sol, high) — 16 findings (6 high, 10 medium), every quote confirmed by the lead, all acted on
Fixed by two Opus writers: fix A (findings 1-4, 6-9, parts of 5 and 15; merge 903b6d5) and fix B (5, 10-16; merge 179c71b), plus lead edits aa87e59 and the next commit (to-questionnaire in Frame, closed-note definition and mirror order in layout.md). Zero new exceptions. Details: .work/review-12.md. Dismissed with reason: the tracker seed templates under zen/references/tracker/ stay verbatim; layout.md says their Claim/Resolve commands run only after the note's commit. Left as is: zen/SKILL.md Models and models.json keep opus as the thermos default; thermos step 5 and Generation step 6 pick the seat by the author's family. No second review round (owner rule: at most one).
Final checks: manifest 234/234, coverage(matt) 0 lost (76 excused of 5194), coverage(zen) 0 lost of 6112, structure 79 skills / 26 playbooks, pi-load 53/53.

## Lessons

- Pi's skill loader would treat an archived SKILL.md under a skill's references as a skill of its own if it recursed; archived upstream SKILL.md files are renamed <name>-SKILL.md, bytes unchanged — check: node .work/checks/pi-load.mjs
- Sentence coverage proves nothing was lost, not that folded text obeys the host's rules: all 16 review findings were imported instructions contradicting zen (tracker as home, delegate-run review, slash names zen lacks) with every coverage check green. A fold needs the cross-family review against the prescriptive pages, not only the loss checks — check: none mechanical; Generation step 6 already requires the review.
- Parallel delegates handled the same kind of text two ways (aihero links kept vs retargeted) because the brief didn't say; a fold brief names one rule per recurring pattern — check: none; brief-writing lesson.
