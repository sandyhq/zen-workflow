# Docs that take a developer from zero to fluent with zen in one reading path

Branch: feat/docs-zero-to-fluent
Base: main
Head: 2beb9ef868b5b3793395be6b5798e65353a18ca4
Date: 2026-12-02
Evidence: pass

## Promises

1. zen ships for Claude Code and Pi only: no Pi extension, no mapping or text for another runtime, and Pi still lists all 53 model-invocable skills — check: `bash .work/checks/runtimes.sh` — result: pass
2. The docs site installs from its lockfile and builds with every page of the docs map — check: `bash .work/checks/site.sh` — result: pass
3. The docs are true to the skills: links resolve, the generated reference and maps match the skills, every skill and playbook has an entry, each term has one home, Learn uses no concept before it is taught, and each rule fails once broken — check: `bash .work/checks/docs.sh` — result: pass
4. Each quick start works as written in a fresh HOME against this checkout, and the runtime reports zen loaded — check: `bash .work/checks/quickstart.sh` — result: pass
5. Each fluency exercise's check fails on the sample as handed out and passes on its solution — check: `bash .work/checks/exercises.sh` — result: pass
6. The README fits one screen, leads with the three claims and links the site and both quick starts (a shape check) — check: `bash .work/checks/readme.sh` — result: pass
7. A newcomer with no context answers real questions from the built site: a fresh agent that read only the site gets at least 8 of 10 right against a key committed before the first page — owner: the trial table, each answer against the key — result: for the owner
8. The docs take a Claude Code or Pi user from zero to fluent: the README, the Learn path, the visuals and one ladder exercise — owner: reads the site as built — result: for the owner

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

## Receipts

- yes to the proposal at 8dd3975: owner, 2026-12-02: "Yes, build it"
- yes to the change at 5dc8d65: owner, 2026-12-02: "yes" to (1) sandyhq/zen-workflow, the public one-commit copy the owner asked for, is the public home: links, install commands and Pages base point there; (2) replace the vendored upstream record zen/references/mattpocock/upstream/ with a pointer to the upstream commit; (3) runtimes.sh also tests tracked file names (and scans the former upstream record), readme.sh checks the README's links resolve.
- yes to the result at ddd6bc9 (PR #22 merged by the owner): owner, 2026-12-02: "merged." then "yes" to "Does your merge of #22 count as your yes to the result?"; accepts promises 7 and 8. Owner feedback before the yes ("the site has no controls", "many links dont work") is handled outside this generation: Pages source switched to GitHub Actions, and the GitHub-view link fix ships as its own PR (fix/github-links).

## Where it stood at the close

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

- The docs workflow builds the site with GitHub Actions, so the Pages source must be "GitHub Actions". With "Deploy from a branch", GitHub serves the README through Jekyll: no nav, no search, and the README's site links lead nowhere. The owner's first look was that page. Check: `gh api repos/sandyhq/zen-workflow/pages --jq .build_type` prints `workflow`.
- zen ships for Claude Code and Pi only, and other-runtime text came back with every upstream fold (Codex, Copilot, Cursor, Bugbot, Zend). The scan that caught it was this generation's promise 1, under .work/checks, which the close removes. Check: keep it as `bash docs/tools/runtimes.sh`.
