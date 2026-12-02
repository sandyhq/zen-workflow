---
title: "Skills"
generated: true
---

# Skills

One page per skill, generated from its SKILL.md frontmatter by `node docs/tools/docs.mjs gen`. Do not edit by hand.

::: v-pre
- [architect](./architect.md): Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in.
- [arena](./arena.md): Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it.
- [automate-me](./automate-me.md): Use for "automate me", "create/update/refresh my -mode skill", "turn/capture my preferences or working style into a skill", or wanting agents to follow how the owner works.
- [babysit](./babysit.md): Watch an open PR — fix failing CI, handle the straightforward review comments, and drive it to a mergeable state.
- [benchmark-checklist](./benchmark-checklist.md): Vet a perf measurement (limiter, tuning, limits, errors, repeatability, relevance, and whether the work happened) before you report or act on it.
- [blast-radius](./blast-radius.md): Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's safe because of by running real code instead of writing it up.
- [bro](./bro.md): Restate the last message in plain human language, with no jargon, with the context that was missing.
- [correct](./correct.md): Find the mistakes agents keep repeating in this repo and make each one impossible.
- [create-formal-verification-skill](./create-formal-verification-skill.md): Generate a project-local skill that formally verifies the code where a bug costs the most and tests reach the least, in any language, with whichever verification tool fits.
- [create-verification-skill](./create-verification-skill.md): Generate a project-local verification skill that drives your app the way a user does — any language, framework, or platform.
- [deslop](./deslop.md): Remove AI-generated code slop and clean up code style
- [domain-modeling](./domain-modeling.md): Build and sharpen a project's domain model: challenge terms against the glossary, sharpen fuzzy words, stress-test relationships with scenarios, and write the glossary and decision records the moment they settle.
- [figure-it-out](./figure-it-out.md): Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away.
- [fix-ci](./fix-ci.md): Find failing PR checks, inspect logs or external check links, and apply focused fixes
- [fix-merge-conflicts](./fix-merge-conflicts.md): Resolve merge conflicts non-interactively, validate build and tests, and finalize conflict resolution.
- [get-pr-comments](./get-pr-comments.md): Fetch and summarize review comments from the active pull request
- [grill](./grill.md): Interview the owner relentlessly, in rounds, until you share one understanding of a plan, decision, or idea; each round asks every question whose prerequisites are settled, each with your recommended answer.
- [how](./how.md): Use for "how does X work", code walkthroughs before changing something, and placement / ownership / layering questions ("where should this live", "which package owns this", "is this the right layer").
- [in-your-own-words](./in-your-own-words.md): Restate in your own words what you think the owner's goals are and what problem they're trying to solve.
- [interrogate](./interrogate.md): Use for "interrogate", "adversarial review", "multi-model review", "challenge this", "stress test this code", "find blind spots", or "tear this apart".
- [ketchup](./ketchup.md): Catch the owner up on what changed in this chat since their last message, in plain words and small visuals.
- [ketchup-video](./ketchup-video.md): Catch the owner up like /ketchup, with a short subtitled video of slides for what happened and the waiting calls as text under it.
- [maintain-formal-verification-skill](./maintain-formal-verification-skill.md): Bring a project's formal verification back in line with the code after the code changes: find the commits that touched verified code, update the model, harness, or properties to describe the code as it is now, rerun, and say whether each failure is drift in the verification or a bug in the code.
- [maintain-verification-skill](./maintain-verification-skill.md): Periodic pass that keeps a project's verification skill and feature map honest: parallel source readers per feature, one live session driving every feature, at most one PR of verified corrections.
- [make-pr-easy-to-review](./make-pr-easy-to-review.md): Prepare PRs for review by cleaning noisy history, improving PR descriptions, and adding reviewer guidance without changing code behavior.
- [no-comments](./no-comments.md): Spawn the comment-sicko subagent, fix accepted findings, and offer encodings for claimed constraints.
- [note](./note.md): File a finding outside the current goal as one backlog note, and write where the work stands at a session's end.
- [okf](./okf.md): Author, maintain, and consume Open Knowledge Format (OKF) knowledge bundles — portable markdown + YAML frontmatter that both humans and agents read.
- [okf-backfill](./okf-backfill.md): Reconstruct an OKF bundle by event-sourcing a repository's history (git log and, where available, Claude Code session transcripts).
- [okf-validate](./okf-validate.md): Check that an Open Knowledge Format (OKF) bundle is conformant with the v0.2 spec (§11).
- [okf-visualize](./okf-visualize.md): Render an Open Knowledge Format (OKF) bundle as a single self-contained, interactive HTML graph (viz.html) — concepts as nodes coloured by type and sized by body length, markdown links and bundle-internal `sources` as edges, a wiki-style detail panel with rendered markdown, v0.2 trust/lifecycle/provenance metadata, and "Links to" / "Cited by" backlinks, layout switching, per-type filter and search.
- [principle-attack-the-premise](./principle-attack-the-premise.md): Apply when two or more fixes that share one premise have failed the same gate.
- [principle-boundary-discipline](./principle-boundary-discipline.md): Apply when wiring validation, error handling, or framework adapters.
- [principle-build-the-lever](./principle-build-the-lever.md): Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks.
- [principle-encode-lessons-in-structure](./principle-encode-lessons-in-structure.md): Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction.
- [principle-exhaust-the-design-space](./principle-exhaust-the-design-space.md): Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase.
- [principle-experience-first](./principle-experience-first.md): Apply when product, UX, or feature-scope tradeoffs come up.
- [principle-explain-the-number](./principle-explain-the-number.md): Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result.
- [principle-fix-root-causes](./principle-fix-root-causes.md): Apply when debugging.
- [principle-foundational-thinking](./principle-foundational-thinking.md): Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share.
- [principle-guard-the-context-window](./principle-guard-the-context-window.md): Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning.
- [principle-laziness-protocol](./principle-laziness-protocol.md): Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading.
- [principle-make-operations-idempotent](./principle-make-operations-idempotent.md): Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries.
- [principle-migrate-callers-then-delete-legacy-apis](./principle-migrate-callers-then-delete-legacy-apis.md): Apply when introducing a new internal API while old callers still exist.
- [principle-minimize-reader-load](./principle-minimize-reader-load.md): Apply when reviewing or shaping code that's hard to trace.
- [principle-model-the-domain](./principle-model-the-domain.md): Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files.
- [principle-never-block-on-the-human](./principle-never-block-on-the-human.md): Apply when tempted to ask 'should I do X?' on reversible work.
- [principle-one-home-per-fact](./principle-one-home-per-fact.md): Apply when you write or move a rule, a lesson, a doc page, a path, or any fact more than one file needs.
- [principle-outcome-oriented-execution](./principle-outcome-oriented-execution.md): Apply during planned rewrites and migrations with explicit phase boundaries.
- [principle-prove-it-works](./principle-prove-it-works.md): Apply after completing a task, before declaring done.
- [principle-redesign-from-first-principles](./principle-redesign-from-first-principles.md): Apply when integrating a new requirement into an existing design.
- [principle-separate-before-serializing-shared-state](./principle-separate-before-serializing-shared-state.md): Apply when concurrent actors might write to the same file, branch, key, or state object.
- [principle-sequence-verifiable-units](./principle-sequence-verifiable-units.md): Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs.
- [principle-subtract-before-you-add](./principle-subtract-before-you-add.md): Apply when sequencing an addition, refactor, or rewrite.
- [principle-test-behavior-not-implementation](./principle-test-behavior-not-implementation.md): Apply when you write, change, or keep a test.
- [principle-type-system-discipline](./principle-type-system-discipline.md): Apply when designing types, reviewing a function signature, or writing code in any statically-typed language.
- [recall](./recall.md): Reconstruct your recent working context from your own chat history, live state, and the shared record (user reports, prior fixes, incidents), then hand back a tight current-state brief.
- [reflect](./reflect.md): Mine the active transcript for durable learnings and route each to a concrete edit on an existing skill.
- [reframe](./reframe.md): Teach the expert words for what the owner is building, borrow words from neighboring fields that solved the same problem, then rewrite their description with them.
- [scaffold-exercises](./scaffold-exercises.md): Create exercise directory structures with sections, problems, solutions, and explainers that pass the AI Hero linter (pnpm ai-hero-cli).
- [sharpen](./sharpen.md): Make a task deeper, not bigger, then rewrite the request.
- [show-me-your-work](./show-me-your-work.md): Keep a reviewable decision trail for long-running or unattended work: a TSV log with one row per decision (what, why, evidence, result).
- [statechart](./statechart.md): Check a TLA+ model of a system that moves between states, such as a product flow, a protocol, or a service, and draw it as a Mermaid statechart.
- [swarm](./swarm.md): Fan out N parallel workers, drain them, and return one report.
- [tdd](./tdd.md): Test-driven development: red → green slices at agreed seams, and the regression test written before a bug fix.
- [teach](./teach.md): Explain a body of work plainly so a person actually understands it.
- [technical-writing](./technical-writing.md): Layered technical-writing standard: Diátaxis structure, Google developer style sentences, STE instruction rules, Global English syntax.
- [thermo-nuclear-code-quality-review](./thermo-nuclear-code-quality-review.md): Run an extremely strict maintainability review for abstraction quality, giant files, and spaghetti-condition growth.
- [thermo-nuclear-review](./thermo-nuclear-review.md): Comprehensive security and correctness audit of a branch's changes.
- [thermos](./thermos.md): Launch both thermo-nuclear review subagents in parallel, then synthesize their findings.
- [to-questionnaire](./to-questionnaire.md): Turn a decision you can't fully answer into a questionnaire for someone else to fill in.
- [typescript-best-practices](./typescript-best-practices.md): TypeScript best practices.
- [unslop](./unslop.md): Cut AI tells from any writing.
- [what-did-i-get-done](./what-did-i-get-done.md): Summarize authored commits over a user-specified time period into a concise update
- [why](./why.md): Use for 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-backed thresholds.
- [wizard](./wizard.md): Generate an interactive bash wizard that walks a human through steps only they can perform.
- [zen](./zen.md): zen's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and verified work.
- [zen-help](./zen-help.md): Guides the owner through zen setup, /zen, and picking the skill, playbook, or principle for a task.
- [zen-setup](./zen-setup.md): Configure which models zen uses per role.
:::
