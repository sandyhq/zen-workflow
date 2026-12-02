### Multi-phase or multi-PR plan

Resolve the driver skill through [zen's Non-negotiables](../references/procedure.md#non-negotiables).

**You own the plan, not the code. The plan is a checklist a worker runs box by box and the owner audits from the evidence.** The plan is the deliverable. Do not implement.

1. When the change is one or two files with no open choice of approach, skip the plan. Say so and stop.
2. Settle open questions by prototype before you write, per `playbooks/prototype.md`. Ask the owner only about a product or preference call that no run can settle. Gather context first: work from whatever is already in the conversation context, the spec in `goal.md` ([the spec](../references/goal-template.md#the-spec)) or a PRD. If the owner passes a reference (a spec path, an issue number or URL) as an argument, fetch it and read its full body and comments. If you have not already explored the codebase, do so to understand the current state of the code, its architecture, existing patterns, and integration layers. Ticket titles and descriptions should use the project's domain glossary vocabulary, and respect ADRs in the area you're touching. Look for opportunities to prefactor the code to make the implementation easier. "Make the change easy, then make the easy change."
3. Write the plan file. Open with what changes, the PR ids in landing order, and the dependency graph, which says which PRs are independent and branch from trunk, which wait for which, and the files each may touch. Then one section per PR. One PR is one change with its own evidence (the **sequence-verifiable-units** principle skill). Slice the PRs as [tracer bullets](#vertical-slices), and give each its [blocking edges](#blocking-edges). Put the [durable decisions](#durable-decisions) in the plan header. Each section has checkboxes for what it depends on, the files it edits, the one change it builds, the result you see, and its verification.
4. Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Each live box drives the real surface through the driver skill, in its own worktree, with a concrete scenario and a pass predicate. The perf box names the metric, the probe, the trunk baseline measured first, and the number that fails. A PR that changes an interaction waits for the owner's review before merge.
5. Hand back the plan path and stop. Execution starts on the owner's explicit go. The hand-back is the quiz: present the proposed breakdown as a numbered list. For each ticket, show:
   - **Title**: short descriptive name
   - **Blocked by**: which other tickets (if any) must complete first
   - **What it delivers**: the end-to-end behaviour this ticket makes work
   - **User stories covered**: which user stories this addresses (if the source material has them)

   Ask the owner, in the same message:
   - Does the granularity feel right? (too coarse / too fine)
   - Are the blocking edges correct: does each ticket only depend on tickets that genuinely gate it?
   - Should any tickets be merged or split further?

   Iterate until the owner approves the breakdown; nothing reaches the tracker until then. Inside a generation this is the proposal, sent once ([Generation step 3](generation.md)). Then [publish](#publishing) the approved tickets.

#### Vertical slices

This playbook (Matt's `to-tickets`) takes a plan, a [spec](https://www.aihero.dev/ai-coding-dictionary/spec), or the conversation you are in, and breaks it into a set of **[tickets](https://www.aihero.dev/ai-coding-dictionary/ticket)**, mirrored on your issue tracker when it has one. Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it.

Break the plan into **tracer bullet** issues (tickets), following the **Vertical slice rules** below: in zen, a ticket is a PR of the plan file or a step of `goal.md`'s `## Plan`. Each ticket is a thin vertical slice that cuts through ALL integration layers end-to-end, NOT a horizontal slice of one layer.

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Prefer many thin slices over few thick ones
- Any prefactoring should be done first
- Do NOT include specific file names, function names, or implementation details that are likely to change as later phases are built in what a ticket delivers; the files each PR may touch stay in the dependency graph (step 3), so workers do not collide
- DO include durable decisions: route paths, schema shapes, data model names

This is what makes the playbook different from the common way to split work, which is to cut one layer at a time and integrate at the end. A **horizontal** slice ships one layer of the change. Nothing works until every layer has landed, and each ticket's acceptance criteria have to reach into work that another ticket owns. A **vertical** slice (the tracer bullet) ships one thin path through all the layers at once, so it is verifiable alone and owns everything it grades. It sizes each ticket to fit in a single fresh [context window](https://www.aihero.dev/ai-coding-dictionary/context-window), because a [session](https://www.aihero.dev/ai-coding-dictionary/session) that has never seen your spec will pick the ticket up.

This is the rule people break most often. One team ran a 26-ticket stack sliced by layer (corpus, producer, aggregator, selector) and got roughly twenty agent runs per closed ticket, about three quarters of them rework. Their own post-mortem traced every failure class back to the horizontal slicing rather than to the implementations.

Two things happen before anything is published. Look for prefactoring (the principle "make the change easy, then make the easy change") and order that work first. Then present the breakdown as a numbered list and quiz the owner on it (step 5): is the granularity right, are the blocking edges real, should anything merge or split. Nothing reaches the tracker until you approve, and that quiz is the place to push back.

#### Blocking edges

Each ticket declares its **blocking edges**: the other tickets that have to finish before it can start. Give each ticket only the blocking edges that must complete before it can start. A ticket with no blockers can start immediately. In `goal.md` they are the `— blocked by:` field of a plan step ([goal template](../references/goal-template.md#line-shapes)). The edges are the point of the artifact. They work in two ways, depending on where they are mirrored:

| Tracker | Where the edges live | How you work them |
| --- | --- | --- |
| Local markdown (`goal.md`, the plan file, or one file per ticket) | Text in one file per ticket, numbered blockers-first | Top to bottom, by hand, or the frontier per Generation step 4 |
| A real tracker (GitHub, Linear) | Native blocking links, or sub-issues where the tracker has them | Any ticket whose blockers are done is on the **frontier** and can be grabbed |

Work the **frontier**: any ticket whose blockers are all done. For a purely linear chain that means top to bottom. The edges live in the ticket either way. The tracker only decides whether anything can act on them in parallel. The plan produces the artifact; running it (one session at a time, or a fleet) is the lead's job, not this playbook's: [Generation step 4](generation.md) and the [Feature playbook](feature.md#the-frontier), not this playbook.

#### Wide refactors

One shape breaks the tracer-bullet rule. **Wide refactors are the exception to vertical slicing.** A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so a single edit breaks thousands of call sites at once and no vertical slice can land green. Don't force it into a tracer bullet; sequence it as **expand–contract**. The one rule is **principle-migrate-callers-then-delete-legacy-apis**: migrate every caller and delete the old form in the same wave. Expand–contract is its one exception, allowed only when one wave is not one verifiable unit, and the old form is deleted in the same generation; the [Refactoring](refactoring.md) playbook follows the same rule. First expand: add the new form beside the old so nothing breaks. Then migrate the call sites over in batches sized by blast radius (per package, per directory), each batch its own ticket blocked by the expand, keeping CI green batch to batch because the old form still exists. Finally contract: delete the old form once no caller remains, in a ticket blocked by every migrate batch. When even the batches can't stay green alone, keep the sequence but let them share an integration branch that all block a final integrate-and-verify ticket; green is promised only there.

This playbook sequences that as **expand–contract** instead:

- **Expand**: add the new form beside the old, so nothing breaks.
- **Migrate**: move call sites over in batches sized by blast radius (per package, per directory), one ticket per batch, each blocked by the expand. CI stays green because the old form still exists.
- **Contract**: delete the old form once no caller remains, in a ticket blocked by every migrate batch.

Where even the batches can't stay green alone, they share an integration branch and all block a final integrate-and-verify ticket. CI only has to be green at that ticket.

#### Durable decisions

Identify durable architectural decisions. Before slicing, identify high-level decisions that are unlikely to change throughout implementation:

- Route structures / URL patterns
- Database schema shape
- Key data models
- Authentication / authorization approach
- Third-party service boundaries

These go in the plan header so every phase can reference them. In a generation they are the spec's Implementation Decisions. When the source is a PRD, the PRD should already be in the conversation. If it isn't, ask the owner to paste it or point you to the file.

#### Parallel or sequential

Two shapes of plan come out of the same slicing:

- **Independently-grabbable tickets** for parallel agents (`AFK`): break a plan, spec, or PRD into independently-grabbable issues using tracer-bullet vertical slices. These tickets are considered ready for AFK agents, so mirror them with the correct triage label (`ready-for-agent`), per the one [publishing](#publishing) rule (Matt's skill applies it unless instructed otherwise); the tickets are agent-grabbable by construction.
- **A sequential plan** (`HITL`): turn a plan, spec, or PRD into a **sequential** plan of vertical slices (tracer bullets), an ordered list of phases you work through one at a time, in a fresh context per phase. This is the sequential, HITL sibling of the parallel shape. Where that one produces independently-grabbable issues for parallel agents, this one produces one ordered sequence you drive by hand, top to bottom. Order the phases in dependency order: each builds on the ones before it, so ask in the quiz whether the ordering is correct, whether each phase builds on the ones before it. These are worked **sequentially by hand**, not handed to parallel agents, so do NOT apply the ready-for-agent triage label; each phase is mirrored as `ready-for-human`. Work the plan one phase at a time with the [Feature playbook](feature.md), clearing context between phases.

#### Publishing

Publish the approved tickets. In zen the tickets are plan steps in `goal.md` or PR sections of the plan file, committed; a tracker is an optional mirror ([Layout](../references/layout.md#issue-tracker-and-domain-docs)). **How** a mirror looks depends on the tracker the tracker setup configured; the tickets are the same either way, only the shape of the blocking edges changes. One rule labels every mirrored ticket: an `AFK` step gets `ready-for-agent`, a `HITL` step gets `ready-for-human`, and a parent (the spec, or a sequential plan's parent issue) gets no readiness label, since nothing runs it. The label strings come from `docs/agents/triage-labels.md`, which the tracker setup writes whenever the mirror carries plan steps:

- **Local files** → the plan file, or one file per ticket under `.work/backlog/` (`.scratch/<feature-slug>/issues/<NN>-<slug>.md` where the repo uses Matt's layout), numbered from `01` in dependency order (blockers first). Each file's "Blocked by" lists the numbers/titles it depends on. Use the per-ticket file template below: one ticket per file, never a single combined file. A sequential plan instead goes in one plan file: write one sequential `plan.md` in the repo root, all phases in order, using the plan-file template below. Or write the plan as a Markdown file named after the feature (e.g. `./plans/user-onboarding.md`): output is a Markdown file in `./plans/`; create `./plans/` if it doesn't exist. A repository with a home of its own for plans keeps it.
- **A real issue tracker (GitHub, Linear, …)** → for each approved slice, publish a new issue to the issue tracker using the **Issue body template** (the tracker issue below): one issue per ticket in dependency order (blockers first) so each ticket's blocking edges can reference real identifiers. Use the platform's native blocking relationship where it has one; otherwise set each ticket's "Blocked by" to the blocking issues. If the source was an existing issue, make each ticket its sub-issue (tracker doc's operation): where the tracker supports it, link each slice to its parent as a native **sub-issue** and wire each blocker as a native **blocking edge** (mechanics in the issue-tracker doc); the `## Parent` and `## Blocked by` body sections are the fallback otherwise. Label each ticket by the one rule above (Matt's skill applies the `ready-for-agent` triage label unless instructed otherwise). For a sequential plan, create **one parent issue** for the whole plan, then **one sub-issue per phase, in order**. Use the platform's native sub-issue / child-issue relationship if it supports one; otherwise create sequential issues and set each phase's "Blocked by" to the previous phase. Use the issue template below for the parent and each phase.

In a generation, `generation.mjs publish <github|gitlab> --repo <owner/name>` builds this mirror from `goal.md`, after `--dry-run` shows the owner its script and target and the owner says yes to publishing ([GitHub](../references/tracker/issue-tracker-github.md#mirror-a-generation), [GitLab](../references/tracker/issue-tracker-gitlab.md#mirror-a-generation)).

Do NOT close or modify any parent issue.

Per-ticket file:

```markdown
# <NN>: <Ticket title>

**What to build:** the end-to-end behaviour this ticket makes work, from the user's perspective, not a layer-by-layer implementation list.

**Blocked by:** the numbers/titles of the tickets that gate this one, or "None (can start immediately)".

**Status:** ready-for-agent

- [ ] Acceptance criterion 1
- [ ] Acceptance criterion 2
```

Tracker issue:

```markdown
## Parent (optional)

The parent issue's title followed by its reference on the tracker (if the source was an existing issue, otherwise omit this section).

## What to build

Describe the end-to-end behavior, not layer-by-layer implementation: the behavior this ticket makes work, from the user's perspective. A concise description of this vertical slice.

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Blocked by

- A reference to each blocking ticket, or "None (can start immediately)". Omit this section when blockers were set as native edges.
```

Sequential plan file. The parent issue of a sequential plan on a tracker has the plan's short name as its title. Body: the one-line summary, a reference to the source PRD/spec, and the ordered list of phase titles. Each phase sub-issue uses the tracker issue above, with the previous phase under `## Blocked by` (omit for the first phase).

```markdown
# Plan: <short name of the work>

A one-line summary of what this plan builds. Reference the source PRD or spec if there is one.

> Source PRD: <brief identifier or link>

## Architectural decisions

Durable decisions that apply across all phases:

- **Routes**: ...
- **Schema**: ...
- **Key models**: ...
- (add/remove sections as appropriate)

## Phases

Each phase is one tracer bullet: a vertical slice worked in a fresh context, top to bottom.

### 1. <Phase title>

**What to build:** Describe the end-to-end behavior, not layer-by-layer implementation: the behavior this phase makes work, from the user's perspective.

**User stories**: <list from the PRD or spec>

- [ ] Acceptance criterion 1
- [ ] Acceptance criterion 2

### 2. <Phase title>

...
```

In either form, avoid specific file paths or code snippets: they go stale fast. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits. When the `/prototype` work ([Prototype](prototype.md)) produced longer code, add a context pointer to where that prototype code lives rather than inlining it.

#### When to reach for it

| Where you are | What to run |
| --- | --- |
| You have a spec and the build spans several sessions | this playbook, or the plan steps of the generation; with a spec issue, `#<spec_issue>` |
| The plan is only in the conversation, never written up | this playbook reads the thread directly, no spec needed |
| The whole change fits in one context window | the [Feature](feature.md) playbook (implement), skip the tickets; step 1 above |
| Nothing is decided yet | the **grill** skill, then [the spec](../references/goal-template.md#the-spec) |
| A [wayfinder](https://aihero.dev/skills-wayfinder) map has cleared | the spec first, to collapse the map, then this playbook |

Tickets that this playbook produced are agent-ready by construction (the `AFK` ones; a `HITL` step is ready for a human, and the parent is never runnable). Don't run the [Triage](triage.md) playbook over them. Triage is for work that arrived from someone else.

#### Common questions

**It produced twelve tickets for a three-line change.**
Over-decomposition is the most reported problem with this kind of slicing, and many users see it. The [model](https://www.aihero.dev/ai-coding-dictionary/model) defaults to atomic units and loses the grouping that would make them meaningful. The quiz step is where you fix this. Ask it to merge tickets, and it will. There is also a lower limit. If the whole change fits in one context window, you don't need this playbook at all (step 1). Go straight to the [Feature](feature.md) playbook.

**The tickets came out one per layer: all the schema in one, all the API in another.**
This is the failure the vertical-slice rule is written against, and agents still produce it sometimes. Catch it at the quiz step by asking one question per ticket: what can I demo when this is done? A ticket with no answer is a horizontal slice. Some people add a "demo path" line to each ticket for this reason, and report that it pushes the model toward vertical slices.

**On GitHub the tickets weren't created as sub-issues of the spec issue.**
This was reported across a dozen runs and several models, [most fully in issue #554](https://github.com/mattpocock/skills/issues/554). Fixed: each ticket is now a sub-issue of its source issue, and the GitHub tracker template gives the command (`gh issue create --parent <n>`, `gh` 2.94+). Re-run the tracker setup ([setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills)) to refresh an older `docs/agents/issue-tracker.md`.

**"Blocked by" was written into the issue body instead of a real blocking link.**
This is the same kind of problem, [reported in issue #513](https://github.com/mattpocock/skills/issues/513), where the agent even stated that GitHub has no native blocking relationship at all. It does: `gh issue create --blocked-by 12,15`. Because tickets publish blockers first, their numbers are always available at creation time. The body text is meant to be the fallback for trackers with no native edge, not the default. The ticket template now omits `## Blocked by` when the edges are native.

**Where do the local tickets go? Matt's v1.1 notes said a root-level `tickets.md`.**
They did, and that was a bug. A single shared file also caused race conditions when parallel agents wrote to it. Local mode now writes one file per ticket, in dependency order, matching the layout the local tracker template already described. The `NN` prefix is a real ticket ID, so a worker's brief can say "ticket 03" instead of retyping a long title. Inside a generation, the plan steps of `goal.md` are written only by the lead (see [Layout](../references/layout.md#roles)), so no two agents share that file.

**It kept truncating when it tried to read my spec.**
A very large spec can outgrow what a tracker issue serves back cleanly. In zen the spec is `goal.md` in git, so read it there. Without a local copy to fall back on, the agent spends [tool calls](https://www.aihero.dev/ai-coding-dictionary/tool-call) fetching chunks again and never reaches the end. Don't [clear](https://www.aihero.dev/ai-coding-dictionary/clearing) or [compact](https://www.aihero.dev/ai-coding-dictionary/compaction) between writing the spec and slicing it. Run them in the same context window and the agent never has to fetch the spec back.

**The acceptance criteria graded nothing: some passed before any work was done.**
The template asks for criteria and says nothing about whether they can fail, so this happens. Three shapes recur: a criterion already true at the base commit, a criterion that only work in another ticket can satisfy, and one that restates the request rather than deriving from the artifact. Vertical slicing prevents most of it, because a slice that delivers new behaviour fails at the base commit by construction. The check is still worth doing by hand, as Generation step 2 does for each promise. For each criterion, name the observation that would show it false, and confirm it fails at the commit the implementer starts from.

**The tickets are published. How do I actually run them?**
The skill stops at the artifact, and there is no auto-dispatch mode outside a generation. Inside a generation, the lead runs the frontier: [Generation step 4](generation.md) gives each unblocked step to a fresh worker per the [Feature playbook](feature.md#the-frontier). Outside one, dispatch is manual: look at the board, count the tickets with no open blockers, and open that many agent sessions. Give each ticket a fresh context, and clear between them. An implementer ([implement](https://aihero.dev/skills-implement)) does not reliably close or check off the ticket when it finishes, on GitHub or in local markdown, so you, the lead, update the ticket's state yourself: it ticks the plan step after its verification ran, and closes the mirrored issue.

#### It's working if

- Every ticket has an answer to "what can I demo when this is done?", and the answer is behaviour, not a layer.
- The list comes back to the owner numbered, with a "Blocked by" line on each, before anything is published.
- The ticket at the top has no blockers and can be started immediately.
- Nothing in a ticket body is a file path or a line number, except a snippet a prototype produced.
- Each ticket reads like something a fresh session could finish without you in the room.
- Prefactoring, where it found any, is at the front of the order rather than mixed into feature tickets.

#### Where it fits

Slicing is a step in the main build chain:

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

Upstream is [the spec](../references/goal-template.md#the-spec) ([to-spec](https://aihero.dev/skills-to-spec)), which hands it a settled spec to slice against. Keep both in one context window, with no clear between them. Downstream is the [Feature](feature.md) playbook ([implement](https://aihero.dev/skills-implement)), which builds one ticket per fresh session (a worker), driving **tdd** ([tdd](https://aihero.dev/skills-tdd)) for the tests and closing with review (**thermos**, [code-review](https://aihero.dev/skills-code-review)). [Running the frontier](feature.md#the-frontier) ([implement-spec](https://aihero.dev/skills-implement-spec)) is the other way down. It reads the same blocking edges as a task graph and builds every ready ticket in parallel on one integration branch. When you're unsure which skill or flow fits, **zen-help** routes you.

**Reply:** the plan path, the PR ids with their dependencies and the review-gated set, and what stays unproven.
