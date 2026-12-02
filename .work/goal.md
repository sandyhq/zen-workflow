# Docs that take a developer from zero to fluent with zen in one reading path

Branch: feat/docs-zero-to-fluent
Base: main
Review: yes

## Goal

Owner, 2026-12-02: "how would we now best write a readme/docs that gets people from 0 to 100 in one go? ... people should learn what makes zen special, how it works vertically and horizontally, how to learn and get fluent with it, when to use what, etc." Then: "yes, build the whole thing", answering the lead's outline (README of one screen, quick starts, Learn in learning-graph order, fluency ladder, guides, generated reference, one running example, Mermaid visuals, doc checks, a cold-reader trial) and its recommended audience: developers who already use Pi or Claude Code.

Owner, round 1: "i dont like the pi plugins so they'll get removed. i deactivated them in my pi, dont need them. we'll create our own later on."
Owner, during round 2: "we are only building for claude and pi. everything else can go (same with all references to the other agents)"

## Problem Statement

zen has 79 skills (25 of them principles) and 26 playbooks, and its README is 23 lines of install notes. A developer who uses Claude Code or Pi has no path from "what is this" to using generations, delegates and reviews fluently, and no page that says when to use which skill. The repo also ships text for nine other runtimes and a Pi extension the owner turned off, so any docs written now would describe things that are about to go.

## User stories

1. As a Claude Code or Pi user, I read one screen and know what zen does differently and how to install it.
2. As a new user, I install zen with one quick start and finish a first task with a check in under 15 minutes.
3. As a learner, I read the Learn pages in order and never meet a term before the page that explains it.
4. As a learner, I climb a ladder of exercises on one sample project, each ending in a check I can run.
5. As a user with a task, I find the skill or playbook to use from a map or a decision tree.
6. As a user whose run went wrong, I find the fix in a troubleshooting guide.
7. As a contributor, I know the docs stay true because a script fails when a skill changes and its page does not.

## Implementation Decisions

Grill round 1, owner, 2026-12-02:
- Home: a docs site ("A docs site (VitePress or similar)").
- AGENTS.md scope line widens. Prescriptive page: the diff is in the proposal.
- Keeping docs true: one dependency-free `docs/tools/docs.mjs`, run by hand, no CI checks.
- Running example and fluency exercises: a tiny sample project in `docs/sample/`, copied out per exercise.
- Real run: annotated excerpts of real sessions, no video; the Matt Pocock fold is the case study.
- The three claims, as drafted: (1) done means a check passed on a clean checkout, not that it builds; (2) you say yes twice per goal, to the proposal and to the result, and state lives in git so any session resumes it; (3) another model family reviews the work, and instructions get a cold trial against an answer key.

Grill round 2, owner, 2026-12-02 (all three as recommended):
- Remove zen's Pi extension (plugins/zen/pi, 3224 lines) as step 1. Its readers go too: plugins/zen/hooks/session-start-context.md (read only by prompt.ts) and plugins/zen/models.json (read only by the extension; each skill's Models section becomes the one home of its role defaults).
- Site generator: VitePress, its dependencies in `docs/package.json` with a pnpm lockfile; the skills package stays dependency-free.
- Hosting: GitHub Pages through a deploy-only workflow (build and publish, no checks). The owner switches Pages on after the merge.

Owner, during round 2: only Claude Code and Pi. Removed with step 1: the mapping files for Codex, Copilot, Antigravity, MiniMax, Muse, Grok, Kimi, DeepSeek Harness, Oh My Pi and OpenCode (about 1,000 lines), zen-setup/copilot.md, the four "On <runtime>, read the platform mapping" lines in each skill, the runtime rows in zen-setup/references/runtimes.md, Matt's codex-interface.md, and the Codex and Copilot readers in reflect/scripts/find-transcript.mjs. "openai-codex" and GPT stay: they name a model family for cross-family review, not a runtime. Codex quick start dropped.

Lead decision (reversible): on Pi without the extension, zen delegates through the harness's own tool where it has one (Zend's create_chats here) and otherwise runs the pieces in sequence. pi-tools.md says so.

Owner, proposal answer: Claude Code installs zen as a plugin. Step 1 restores a minimal manifest (.claude-plugin/marketplace.json and plugins/zen/.claude-plugin/plugin.json, as at c2bf35e^, without hooks) so the four agent files register as zen:* agent types.

Docs map (the site's navigation, in reading order):
- Home: the three claims, the lifecycle diagram, pick a quick start.
- Quick starts: Pi; Claude Code.
- Learn, in learning-graph order: 1 Tasks and checks; 2 Promises and the proposal (first yes); 3 The generation, top to bottom; 4 Where state lives (.work/, lineage/, docs/decisions/, backlog notes); 5 The plan as a task graph (frontier, AFK and HITL); 6 Delegates and reviews across model families, cold trials; 7 Result and close (second yes, receipts, lineage); 8 The layers (/zen, playbooks, skills, principles, references, scripts); 9 The map (skills by phase and job).
- Fluency ladder on docs/sample: L0 ask a question (/how), L1 a small task with a check (light path), L2 a bug fixed test-first, L3 a full generation, L4 delegates and a cross-family review, L5 your own skill or principle (/correct, /automate-me).
- Guides: choose the right skill (decision tree from zen-help's flows); fix a run that went wrong; case study: the Matt Pocock fold; customize zen; models and cost; what zen never does without asking; contribute a skill; FAQ.
- Reference, generated: one page per skill, playbook and principle; the glossary.

Learning graph (concept order; a Learn page may use only concepts introduced on or before it): task, check, promise, proposal, yes, generation, goal.md, branch state, plan step, blocking edge, frontier, AFK, HITL, delegate, worktree, model family, review, cold trial, result, receipt, close, lineage, backlog note, playbook, skill, principle, reference.

Testing decisions, the seams: docs.mjs is the one seam for truth (`check`, `selftest`, `built`, `quickstart`, `exercises`). Learn pages declare `introduces:` and `uses:` in frontmatter; the order rule reads those. Reference pages and both maps are generated from SKILL.md frontmatter and zen-help/references/flows.md, never hand-edited.

## Done when

1. zen ships for Claude Code and Pi only: no Pi extension, no mapping or text for another runtime, and Pi still lists all 53 model-invocable skills — check: `bash .work/checks/runtimes.sh`
2. The docs site installs from its lockfile and builds with every page of the docs map — check: `bash .work/checks/site.sh`
3. The docs are true to the skills: links resolve, the generated reference and maps match the skills, every skill and playbook has an entry, each term has one home, Learn uses no concept before it is taught, and each rule fails once broken — check: `bash .work/checks/docs.sh`
4. Each quick start works as written in a fresh HOME against this checkout, and the runtime reports zen loaded — check: `bash .work/checks/quickstart.sh`
5. Each fluency exercise's check fails on the sample as handed out and passes on its solution — check: `bash .work/checks/exercises.sh`
6. The README fits one screen, leads with the three claims and links the site and both quick starts (a shape check) — check: `bash .work/checks/readme.sh`
7. A newcomer with no context answers real questions from the built site: a fresh agent that read only the site gets at least 8 of 10 right against a key committed before the first page — owner: the trial table, each answer against the key
8. The docs take a Claude Code or Pi user from zero to fluent: the README, the Learn path, the visuals and one ladder exercise — owner: reads the site as built

Checks run at framing (044c4f0 + checks): 1 fails (483 lines; its Pi-load part passes: it guards behavior to keep), 2 to 6 fail (no docs yet, README lacks the claims).

After the merge (close checks, not promises): the deploy workflow publishes the site once the owner switches Pages on; the README's site link answers 200.

## Not doing

- Codex or any runtime other than Claude Code and Pi.
- A replacement Pi extension ("we'll create our own later on").
- Video or GIFs; translations; versioned docs.
- CI checks: docs.mjs runs by hand; the workflow only builds and publishes.
- Switching Pages on (the owner's, after the merge).
- Rewriting skill content beyond removing the runtimes and the extension; the docs describe zen as it is.
- The backlog note pause-safely-vs-note.

## Plan

- [x] 1. Remove the Pi extension and every other runtime (AFK, implementer Opus high, Refactoring playbook). Files: plugins/zen/pi/, plugins/zen/hooks/, plugins/zen/models.json, package.json (pi.extensions, peerDependencies, description), the ten other-runtime mapping files, zen-setup/copilot.md, mattpocock/codex-interface.md and its manifest row, runtimes.md, the per-skill runtime lines, the "match models.json" lines in seven skills, pi-tools.md rewritten for Pi without the extension, reflect/scripts/find-transcript.mjs, README table rows; Claude Code install form per the proposal's answer. Check: runtimes.sh — blocked by: none
- [x] 2. Site tracer bullet (AFK, implementer Sonnet high, Feature playbook): docs/package.json and pnpm-lock.yaml (VitePress), docs/.vitepress/config.mts with the docs map as navigation, a home page stub, one Learn page, one generated reference page, docs/tools/docs.mjs with `check` (links), `selftest` and `built`, .github/workflows/docs.yml (deploy only), .gitignore for docs/node_modules and dist. Check: site.sh, docs.sh — blocked by: none
- [x] 3. Learning graph, glossary and the cold-reader key (lead): docs/reference/glossary.md (its row order is the learning graph; no separate graph.md, so the order has one home), .work/trial-key.md with 10 questions a newcomer would ask, committed before any content page. Check: docs.sh (graph and glossary parse) — blocked by: 2
- [x] 4. Generated reference and the horizontal map (AFK, Sonnet high): docs.mjs `gen` writes a page per skill, playbook and principle, the phase-by-job map and the decision tree from flows.md; `check` fails on drift and on a missing entry. Check: docs.sh — blocked by: 1, 2
- [x] 5. Learn pages 1 to 9 with Mermaid diagrams: lifecycle, owner/lead/delegate/reviewer swimlane, plan-step states, state file tree, layer stack (AFK, Opus high, technical-writing skill). `check` gains the order rule. Check: docs.sh, site.sh — blocked by: 3
- [x] 6. Quick starts for Pi and Claude Code, and docs.mjs `quickstart` (AFK, Sonnet high). Check: quickstart.sh — blocked by: 1, 2
- [x] 7. Sample project and the ladder L0 to L5, each with a check and a solution, and docs.mjs `exercises` (AFK, Sonnet high). Check: exercises.sh — blocked by: 3
- [x] 8. Guides, with annotated excerpts from this repo's lineage and sessions for the case study (AFK, Opus high). Check: docs.sh, site.sh — blocked by: 4, 5
- [x] 9. README, AGENTS.md scope line, package.json description (lead). Check: readme.sh — blocked by: 1, 5, 6
- [x] 10. Cold-reader trial: a fresh Sonnet agent reads only the built site (no repo) and answers the 10 questions; the lead scores against the key (lead). Check: promise 7 — blocked by: 4, 5, 6, 7, 8, 9

Parallel writers get one brief with the style rules (technical-writing skill, HUMANS-style plain words) and one rule per recurring pattern: how to link a skill, how to show a prompt, how to mark a runtime difference.

Likeliest failure: parallel writers produce pages that use terms before teaching them and drift apart in voice, so the path stops being one path. Prevention: the order rule in docs.mjs over `introduces:`/`uses:` frontmatter, plus the shared brief. Tripwire: docs.sh order failures, and trial misses on questions whose answer sits on a Learn page.

AGENTS.md diff (step 9):
- "This repo holds agent skills and a Pi extension, nothing else." becomes "This repo holds zen's agent skills for Claude Code and Pi, and their docs site in docs/, nothing else. Other runtimes are out of scope: add no mapping or text for them."
- "Pi loads this repo through the `pi` field in `package.json`. Keep everything the extension reads under `plugins/zen/`." becomes "Pi loads the skills through the `pi` field in `package.json`."
- New: "After changing a skill's frontmatter or zen-help's flows, run `node docs/tools/docs.mjs gen` then `check`. — check: `node docs/tools/docs.mjs check`"

## Receipts

- yes to the proposal at 8dd3975: owner, 2026-12-02: "Yes, build it"
- yes to the change at 5dc8d65: owner, 2026-12-02: "yes" to (1) sandyhq/zen-workflow, the public one-commit copy the owner asked for, is the public home: links, install commands and Pages base point there; (2) replace the vendored upstream record zen/references/mattpocock/upstream/ with a pointer to the upstream commit; (3) runtimes.sh also tests tracked file names (and scans the former upstream record), readme.sh checks the README's links resolve.

## Where it stands

Build: steps 1-7 done and merged (last merge 4fedbd4). Step 9 done by the lead (README 40 lines, readme.sh 0; AGENTS.md scope line and package.json description came with step 1). Step 8 merged b9539e1 (docs check 0 failures, 0 stubs; map flowchart renders as SVG in headless Chrome). Lead follow-ups: the generated map shows zen names where flows.md keeps upstream commands (/retro → /reflect, /handoff → Pause safely playbook); plugin.json description no longer names pstack-claude or Cursor (attribution stays in NOTICE.md).  Fix attempts: 0.
Check: generation.mjs check at 39f4969 (after review fixes A 7e04098, B 174ecce, zen-workflow switch): promises 1-6 pass, 7-8 for the owner. Review: done, one round, sorted below. Result: PR open on sandyhq/zen; zen-workflow gets a fresh one-commit snapshot after the owner's yes to the result and the merge.
Decisions since the proposal: (a) glossary row order is the learning graph, no graph.md; (b) runtimes.sh excludes mattpocock/exceptions (verbatim provenance) and also catches "Cursor's", "Cursor driver", "cursor-skill"; (c) owner 2026-12-02 "we dont use any github copilot": watch-pr's Copilot code review exclusion and its test removed (bun test watch-pr 292 pass), no Copilot exclusion in the check; (d) Learn frontmatter gains previews: (a later term named early, only with a link to its page), enforced by the order rule; (e) docs/reference/phases.json assigns each skill one phase (no repo source assigned phases; judgment, unclear: zen, zen-setup, note, automate-me, reflect); (f) Claude Code pages give the prefixed form /zen:zen, /zen:how: the init message lists plugin skills only as zen:*; a bare /zen was not tested (Claude login expired on this machine); (g) quickstart check copies no auth: neither runtime needs a login to report what it loaded.
Seen: all 13 Learn diagrams render as SVG in headless Chrome (step 5). Not yet seen: the map flowchart (step 4) in a browser.

### Step 10: cold-reader trial (Sonnet, high; pi -p with -ns -ne -nc -np --no-mcp and read/grep/find/ls only, so no zen skill, extension or AGENTS.md reached it; read only a copy of the built site; key committed at 722da03)
First picks: 10 of 10 match the key (pass mark 8); answers with sources in .work/trial-answers.md. The reader's unclear points (numbered as in its list, not the key's) and dispositions:
- #4 the `<plugin>` path in generation.mjs status is never made concrete: act. fix-a-run now names it per runtime and says /zen runs the command itself.
- #2 "twice per goal" vs the extra yes for a changed promise; #3 done vs merge: dismiss. The pages state both, as the key does.
- #1 Learn 3's "three paths" unlisted, #5 where note writes with no goal, #6 how/why reference pages are one paragraph, #7 result while a HITL step is open: consider. Filed in .work/backlog/docs-trial-gaps.md.

### Review (one round, GPT openai-codex/gpt-6.2-sol high, at 7552b54: Standards bugs, Standards quality, Spec)
Act (fix A docs/, fix B plugins/, both Sonnet high, from 0284809): repeated setup copies into the caller's folder when /tmp/tally exists (both Standards + Spec reproduced; mktemp -d, && chain, quickstart probe runs setup); Learn 8 says principles are hidden from Claude Code's slash menu (they are listed; disable-model-invocation only stops the model); /handoff and Claude-side /grill don't exist; zen-help still says "describes Cursor" and links a removed README anchor; L5 fresh agent can't find skills/, L5 check passes without a system message; L3 check splits on spaces; docs.mjs: L0-L5 required, one glossary home per term, rendered hrefs/anchors checked; worktree-audit scans the old Pi zen root again; glossary AFK and "2 reviewers" wording; Zend named in Pi delegation text (no product names); 25 Codex agents/openai.yaml files and Bugbot (Cursor's review bot) handling removed per the owner's scope rule; leftover `agent` call wording; AGENTS.md regeneration line (plan step 9).
Consider, backlog (review-followups.md): gen writes before validating; map chart reads as a decision tree; six skills repeat the effort paragraph; forward-use check beyond frontmatter; quickstart can't see a signed-in first task; exercises accept any non-zero red; built trusts map.json.
Dismiss: pi-load and L5 need a logged-in Pi (whoever runs them uses Pi; quickstart already covers the logged-out listing); pin 53 skills (the set comes from SKILL.md frontmatter, which is the promise; a pin breaks on every new skill); Claude Desktop branch in zen/SKILL.md (Claude, in scope); mentions in .work/ (working state, removed at close).
Deviations recorded: playbooks reference is one generated page with a section per playbook, not a page each (step 4 decision; the map links sections); the case study cites lineage and commits, not session excerpts (the fold's sessions were not kept).
Decided by the owner (receipt above): public home zen-workflow, upstream record replaced by a pointer, both check changes.

## Lessons
