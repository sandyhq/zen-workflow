---
name: thermos
description: "Launch both thermo-nuclear review subagents in parallel, then synthesize their findings. Use for thermos, double thermo review, or combined bug/security and code-quality branch audits. Also use to review a branch, a PR, or work-in-progress changes since a fixed point (commit, branch, tag, or merge-base), or when asked to \"review since X\": Standards and Spec axes, reported side by side."
---

# Thermos

Run the two thermo review passes as async background subagents in parallel, then synthesize their results.

Two-axis review of the diff between `HEAD` and a fixed point the owner supplies. The review goes along two axes, and each keeps its own report:

- **Standards**: does the code conform to this repo's documented coding standards? Both thermo-nuclear subagents carry this axis. They also hunt bugs, breakages and security risks, which the Standards axis of a plain standards review would not.
- **Spec**: does the code faithfully implement the originating issue or spec? In zen the spec is the stories of `.work/goal.md` with their criteria (`## Done when` in an older goal), and the plan steps that serve them. A third subagent carries this axis.

Both axes run as **parallel subagents** so they don't pollute each other's context, then this skill aggregates their findings. Start every subagent with a fresh context window. A reviewer of another model family than the author reads the diff, as zen's Subagents section says; the independent version of this review is a fresh session that did not write the code.

An issue tracker is optional in zen: `.work/backlog` is the home of work, and a tracker is a mirror of it that [layout](../zen/references/layout.md) describes. A repo with a tracker mirror has the tracker doc that the tracker step of `/zen-setup` writes (Matt's `/setup-matt-pocock-skills`). If you need the tracker and have no such doc, tell the owner to run `/zen-setup`. Without a tracker, the Spec axis reads `.work/goal.md` and the other sources below.

Never call this skill, `/code-review`, or any other review skill from inside a reviewer. See [No recursion](#no-recursion).

## Workflow

1. Determine the review scope from the request, PR, current branch, or changed files. Pin the fixed point: whatever the owner said is the fixed point (a commit SHA, branch name, tag, `main`, `HEAD~5`, etc.). In a generation, the fixed point is the merge-base with the `Base:` branch of `goal.md`, so Generation step 6 names none. Outside a generation, if the owner didn't specify one, ask for it.
2. Gather the diff and any file/context excerpts needed for reviewers to evaluate the change without guessing. Capture the diff command once: `git diff <fixed-point>...HEAD` (three-dot, so the comparison is against the merge-base). Also note the list of commits via `git log <fixed-point>..HEAD --oneline`. Before going further, confirm the fixed point resolves (`git rev-parse <fixed-point>`) and the diff is non-empty. A bad ref or empty diff should fail here, not inside parallel subagents. The diff excludes uncommitted work, so commit first, then review, then amend or add a fixup.
3. Look for the originating spec, in this order:
   1. The stories (`## Done when` in an older goal) and the plan of `.work/goal.md`, when the branch carries one.
   2. Issue references in the commit messages (`#123`, `Closes #45`, GitLab `!67`, etc.), fetched via the workflow in the tracker doc.
   3. A path the owner passed as an argument.
   4. A spec file under `docs/`, `specs/`, or `.scratch/` matching the branch name or feature.
   5. If nothing is found, ask the owner where the spec is. If they say there isn't one, or no owner is there to answer, as in a generation, the **Spec** subagent skips and the report says "no spec available".
4. Identify the standards sources. Search the repo for every file that documents how code should be written. When `CODING_STANDARDS.md` or `CONTRIBUTING.md` exists, it must be on the list. The prescriptive pages of [layout](../zen/references/layout.md#a-projects-knowledge-prescriptive-and-descriptive) (`AGENTS.md`, the vision, decisions) belong on it too.

   On top of whatever the repo documents, the Standards axis always carries the **smell baseline** below: a fixed set of Fowler code smells (_Refactoring_, ch.3) that applies even when a repo documents nothing. Two rules bind it:

   - **The repo overrides.** A documented repo standard always wins; where it endorses something the baseline would flag, suppress the smell.
   - **Always a judgement call.** Each smell is a labelled heuristic ("possible Feature Envy"), never a hard violation. Like any standard here, skip anything tooling already enforces.

   Each smell reads *what it is* → *how to fix*; match it against the diff:

   - **Mysterious Name**: a function, variable, or type whose name doesn't reveal what it does or holds. → rename it; if no honest name comes, the design's murky.
   - **Duplicated Code**: the same logic shape appears in more than one hunk or file in the change. → extract the shared shape, call it from both.
   - **Feature Envy**: a method that reaches into another object's data more than its own. → move the method onto the data it envies.
   - **Data Clumps**: the same few fields or params keep travelling together (a type wanting to be born). → bundle them into one type, pass that.
   - **Primitive Obsession**: a primitive or string standing in for a domain concept that deserves its own type. → give the concept its own small type.
   - **Repeated Switches**: the same `switch`/`if`-cascade on the same type recurs across the change. → replace with polymorphism, or one map both sites share.
   - **Shotgun Surgery**: one logical change forces scattered edits across many files in the diff. → gather what changes together into one module.
   - **Divergent Change**: one file or module is edited for several unrelated reasons. → split so each module changes for one reason.
   - **Speculative Generality**: abstraction, parameters, or hooks added for needs the spec doesn't have. → delete it; inline back until a real need shows.
   - **Message Chains**: long `a.b().c().d()` navigation the caller shouldn't depend on. → hide the walk behind one method on the first object.
   - **Middle Man**: a class or function that mostly just delegates onward. → cut it, call the real target direct.
   - **Refused Bequest**: a subclass or implementer that ignores or overrides most of what it inherits. → drop the inheritance, use composition.
5. Spawn both sub-agents in parallel (the two thermo reviewers for Standards, and the Spec one when a spec exists). Issue both sub-agent calls together, in the foreground, and aggregate the reports they return. Zen's rule wins on the foreground: launch both subagents in the same message with `run_in_background: true`, with the Spec one beside them:
   - `subagent_type: "zen:thermo-nuclear-review-subagent"` for bugs, breakages, security, devex regressions, feature-flag leaks, and other branch-audit risks (Standards axis).
   - `subagent_type: "zen:thermo-nuclear-code-quality-review-subagent"` for maintainability, structure, file-size growth, spaghetti, abstractions, and codebase-health risks (Standards axis).
   - A Spec subagent, `subagent_type: "zen:zen-agent"`, `readonly` where the runtime offers it (Spec axis). Skip it when step 3 found no spec, and note this in the final report.

   Pick each reviewer seat by the author's family: every seat runs a model of another family than the one that wrote the diff. Set `model` on both thermo subagents to the `thermos reviewers` line in `zen-models.md`, or to the default in [Models](#models) if the sheet or that line is missing, only when that model is of another family than the author's; otherwise take a model of another family that can run. When no seat of another family can run, record `BLOCKED: independent review` and report the review gate as blocked, per [Generation step 6](../zen/playbooks/generation.md) and the Subagents section of the **zen** skill. Leave `model` unset when the value is `auto` or `inherit-parent`. If the `Agent` tool rejects a slug, use the default and say so. If it rejects the default, use the closest valid slug of the same family from its error message. Pick each subagent's reasoning level for the job, per the Subagents section of the **zen** skill.
6. Pass each subagent the same scoped diff/file context and ask it to return prioritized findings with file references and evidence. Open each brief with the worker.md line the **zen** skill requires for every agent (`Read <path>/worker.md before anything else.`), and end every brief with the line from [No recursion](#no-recursion). Add what its axis needs:

   **Standards sub-agent brief** (both thermo subagents) should include:

   - The full diff command and commit list.
   - The list of standards-source files you found in step 4, **plus the smell baseline from step 4** pasted in full (the subagent has no other access to it).
   - The task: "Report, per file/hunk, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls: documented-standard breaches can be hard, but baseline smells are always judgement calls, and a documented repo standard overrides the baseline. Skip anything tooling enforces. Under 400 words."

   **Spec sub-agent brief** should include:

   - The diff command and commit list.
   - The path or fetched contents of the spec (for a generation, the promises and their checks).
   - The task: "Report: (a) requirements the spec asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong. Quote the spec line for each finding. Under 400 words."
7. After both finish, synthesize the results with findings first, deduplicated across reviewers. Then aggregate. Present the reports under `## Standards` and `## Spec` headings, verbatim or lightly cleaned. Within the Standards axis, synthesize the two thermo reports with findings first, deduplicated across reviewers. Weight overlapping findings more heavily, resolve disagreements with your own judgment, and keep summaries brief. Do **not** merge or rerank findings across the two axes, because the axes are deliberately separate (see [Why two axes](#why-two-axes)).

   End with a one-line summary: total findings per axis, and the worst issue _within each axis_ (if any). Don't pick a single winner across axes: that's the reranking the separation exists to prevent. Sub-agent output is a hypothesis, not evidence, and this step does not re-verify each claim against the files; read each finding's citation before you act on it, and give each finding a disposition as Generation step 6 asks.

If individual background summaries are already visible to the owner, do not restate them wholesale. Surface the unified verdict, the highest-signal findings, and any remaining uncertainty.

## No recursion

A reviewer must not call this skill again. The Standards and Spec briefs do not otherwise forbid delegation, so a subagent can find the skill again and fan out again; one report reached more than 50 agents. Every brief therefore ends with this line: "Do not invoke `/code-review`, `thermos` or spawn additional agents: perform this review directly." Delegation in zen is one level deep, so a worker cannot start chats of its own; the line holds on runtimes where it can. If you run this unattended, watch the agent count.

## Why two axes

A change can pass one axis and fail the other:

- Code that follows every standard but implements the wrong thing → **Standards pass, Spec fail.**
- Code that does exactly what the promise asked but breaks the project's conventions → **Spec pass, Standards fail.**

Reporting them separately stops one axis from masking the other.

[The two-axis review guide](references/code-review-guide.md) says when to reach for this skill, what each axis needs, and answers the common questions.

## Models

Role defaults; this section is their one home. A matching role line in the `zen-models.md` override sheet overrides each at runtime; `/zen-setup` writes it and lists its path per runtime.

- thermos reviewers: `opus`, for a diff a Claude model did not write; for one it did, a model of another family (step 5)

## Reasoning effort

A role value in the override sheet may name a reasoning effort after its model, as in `opus @xhigh`. Levels on Claude Code: `low`, `medium`, `high`, `xhigh`, `max`. Which ones apply depends on the model. A value without `@` takes the sheet's `default effort` line, a level or `session`, and `session` when the sheet has no such line. On Claude Code, `session` sets no effort. Strip the suffix before reading the model: `inherit-parent` or `auto` still omits `model` at every level, and a model name is passed as `model`. Pass the level as the dispatch's effort field and keep the `subagent_type` you would otherwise use. That is `effort` on the Claude Code `Agent` call. On Pi, the [Pi mapping](../zen/references/pi-tools.md) says what each level and `session` become.
