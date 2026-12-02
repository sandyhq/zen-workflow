# Routing a situation to a flow

A **flow** is a path through the skills. This page is the router: Matt's `ask-matt`, folded into zen-help, with each of his steps named by the zen home that now does its job. Matt's names stay beside zen's, so someone who knows `/to-spec` or `/triage` finds the step, and [the list of Matt's names](matts-skill-names.md) says where each one went.

## What it does

The router is for the situation you are in (an idea you cannot start, a pile of incoming bug reports, a [session](https://www.aihero.dev/ai-coding-dictionary/session) that has run long). It names the skill or the sequence of skills that fits, plus where the owner's decisions in that sequence sit.

It recommends and stops. It does not grill, write a [spec](https://www.aihero.dev/ai-coding-dictionary/spec), open a file or fire the skill it just named; what you get back is the next thing to type, and you type it. It is also a hand-written map of the skills in this repo rather than a scan of what you have installed, so it will not route you over your own skills or another author's.

You don't remember every skill, so ask. You invoke this by typing `/ask-matt`; the agent won't reach for it on its own. In zen, type `/zen-help` with your situation; zen-help also answers when the owner asks which skill fits.

In zen the next thing to type is a zen command: `/grill` with a mode word (`/grill me`, `/grill docs`), `/zen` with the request, which runs the playbook (Generation, Feature, Triage, Wayfinding and the other playbooks have no slash command of their own), or `/zen-setup` for an optional tracker mirror. Matt's slash names on this page are aliases that say which step is meant; zen installs no command under them.

Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only.

Most paths run along one **main flow**, and two **on-ramps** merge onto it. Everything else is standalone, or a vocabulary layer that runs underneath.

## When to reach for it

| Your situation | What the router gives back |
| --- | --- |
| An idea, and no idea where to start | The head of the main flow, and whether the build is small enough to skip the spec |
| Bugs and requests arriving from other people | The [triage](../../zen/playbooks/triage.md) on-ramp, and why [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket) you generated yourself don't belong on it |
| Two skills that look interchangeable | The line between them, and it is usually one concrete test rather than a matter of taste. `grill-me` or `grill-with-docs` turns on whether you are in a working directory; `grill-with-docs` or [wayfinder](../../zen/playbooks/wayfinding.md) turns on whether the effort fits one session |
| A long session and a decision about the [context](https://www.aihero.dev/ai-coding-dictionary/context) | The ordered tree over the five options at a phase boundary |
| A skill you have already picked | Nothing useful. Invoke that skill directly. |

## The main flow: idea → ship

The route most work travels. You have an idea and want it built. In zen this route is the [Generation](../../zen/playbooks/generation.md) playbook for planned work, and each of Matt's steps below names the Generation step or playbook that holds it.

1. **`/grill`** (Matt's **`/grill-with-docs`**) sharpens the idea by interview. In a generation it is Frame, and it may run in rounds before the one proposal. Start here whenever you are **working in a working directory**: it's stateful, retaining what it learns in `GLOSSARY.md` and ADRs, at the homes [layout](../../zen/references/layout.md) names. (No working directory? Use `/grill me` without the files, Matt's `/grill-me`, covered under Standalone. Both run the same `/grilling` primitive; `grill-with-docs` is the one that leaves a paper trail, which makes it the better of the two whenever a repo is there to leave it in.) The skill is [`grill`](../../grill/SKILL.md).
2. **Branch: can you settle every question in conversation?** If a question needs a runnable answer (state, business logic, a UI you have to see), detour through a prototype. In zen the detour is a step of the plan, run by the [Prototype](../../zen/playbooks/prototype.md) playbook, and zen prototypes a fork it can settle by running something instead of asking. When the prototype lives in another directory or another harness, bridge it with **`/handoff`** in both directions (a prototype lives in its own directory, which is exactly what `/handoff` is for; see Phase boundaries). Matt's [handoff](../../zen/playbooks/pause-safely.md#handoff-a-checkpoint-that-travels) is zen's Pause safely playbook:
   - **`/handoff`** out, then open a fresh session against that file,
   - **`/prototype`** to answer the question with throwaway code,
   - **`/handoff`** back what you learned, and reference it from the original idea thread.
3. **Branch: is this a multi-session build?**
   - **Yes** → **`/to-spec`** (turn the thread into a spec), which is [Generation](../../zen/playbooks/generation.md) step 2: the spec is the goal's promises, each with its check, and the plan. Then **`/to-tickets`** splits it into tracer-bullet tickets, each declaring its **blocking edges**, which is the [Multi-phase plan](../../zen/playbooks/multi-phase-plan.md) playbook. Then work the tickets one of two ways:
     - **`/implement`** (Matt's; in zen `/zen` with the step) per ticket, **`/clear`ing context between each one**, which is the [Feature](../../zen/playbooks/feature.md) playbook. On a local tracker that's one file per ticket under `.scratch/<feature>/issues/` in Matt's setup and one note per ticket under `.work/backlog/` in zen, worked blockers-first by hand; on a real tracker, an optional mirror of the backlog, the edges become native blocking links, so any ticket whose blockers are done can be grabbed. Each ticket is self-contained, so the last one's context is disposable.
     - **`/implement-spec`** for the whole spec in one run, which is [Generation](../../zen/playbooks/generation.md) step 4 (Build). It reads the tickets as a **task graph**, runs implementer subagents across the ready **frontier** in parallel, and lands everything on one **integration branch**; in zen the subagents are workers with their own worktrees, merged into the generation's branch. Reach for it when you'd rather orchestrate the build than drive each ticket yourself.
   - **No** → in zen, small planned work takes Generation's [light path](../../zen/playbooks/generation.md#light-path): one proposal and the owner's yes, one commit, the result. Work whose every decision is already settled needs no proposal and runs the [Feature](../../zen/playbooks/feature.md) playbook through `/zen`. Matt's route here was **`/implement`** right here, in the same context window.

   Either way, the code gets built by driving **[`/tdd`](../../tdd/SKILL.md)** (one red-green slice at a time) and closes out with **`/code-review`**, a two-axis review (Standards + Spec) of the diff, which is [thermos](../../thermos/SKILL.md) and [Generation](../../zen/playbooks/generation.md) step 6. `/implement` runs both per ticket; `/implement-spec`'s implementers each drive `/tdd`, and it runs one `/code-review` over the integration branch. Reach for **`/tdd`** on its own when you just want to build a concrete behaviour test-first without a full spec, and **`/code-review`** on its own whenever you want to review a branch or PR against a fixed point.

   When the work goes up as a pull request, **`/pr`** shapes the body, which is the [Opening a PR](../../zen/playbooks/opening-a-pr.md) playbook: the smallest visual that shows the change, before/after evidence that it works, and a one-way or two-way door call. It's model-invoked, so the agent reaches for it whenever it writes a PR.

4. **`/retro`** closes the loop, as [`/reflect`](../../reflect/SKILL.md) and [`/correct`](../../correct/SKILL.md) do in zen, and as Generation step 8 does at the close. After a build, and especially one that went sideways, it looks back over the session and suggests changes to the agent's **environment**, not the code: navigation pointers, automated checks, the coding standards `/code-review` enforces, steering files, tooling. Mechanical mistakes become deterministic checks; judgement calls become coding standards. The next build then starts from a better environment.

### Context hygiene

Keep steps 1–3 in **one unbroken context window** (don't compact or clear until after `/to-tickets`) so the grilling, spec, and tickets all build on the same thinking. In zen the goal file carries what the window holds once the owner has said yes, so the proposal is the earliest safe boundary. Each `/implement` then starts fresh, working from the ticket. Run `/retro` in the session it's looking back on, before you clear; after clearing, point it at that session's log instead.

The limit on this is the **[smart zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone)**: the window (~150k tokens on state-of-the-art models) within which the model still reasons sharply. If a session approaches it before `/to-tickets`, don't push on degraded; `/compact` at the nearest phase boundary and carry on (see Phase boundaries).

## On-ramps

A starting situation that generates work, then merges onto the main flow.

- **Bugs and requests piling up** → **`/triage`**, which is the [Triage](../../zen/playbooks/triage.md) playbook. It moves issues through triage roles and produces agent-ready issues, which a generation's step later picks up (Matt's **`/implement`**).

  Triage is only for issues **you didn't create**: bug reports, incoming feature requests, anything that arrives raw. Tickets that `/to-tickets` produced are already agent-ready, so **don't triage them**.

- **Something's broken** → **`/diagnosing-bugs`**, which is the [Bug fix](../../zen/playbooks/bug-fix.md) playbook. For the hard ones: the bug that resists a first glance, the intermittent flake, the regression that crept in between two known-good states. It refuses to theorise until it has a **tight feedback loop** (one command that already goes red on *this* bug), then fixes with a regression test. Once the fix is in, run **`/retro`** in the same session to ask what would have prevented the bug; where the real finding is that there's no good seam to lock it down, that's a job for **`/improve-codebase-architecture`**, the [Refactoring](../../zen/playbooks/refactoring.md) playbook.

- **A huge, foggy effort: a greenfield project or a huge feature build, too big for one session** → the [Wayfinding](../../zen/playbooks/wayfinding.md) playbook through `/zen` (Matt's **`/wayfinder`**), and the most cognitively demanding flow here. When the way from here to the destination isn't visible yet, it charts a **shared map** of **decision tickets** on the issue tracker and resolves them one at a time, producing **decisions, not deliverables**, until the fog is pushed back and the way is clear. Where **`/grill docs` (Matt's `/grill-with-docs`)** sharpens an idea you can hold in one session, wayfinder is for the idea you can't, and it's slower and denser, so save it for exactly that, never a well-scoped feature.

  When the map clears, **it hands off, it doesn't build**: merge onto the main flow at **`/to-spec`**, which collapses the map's linked decisions into a buildable plan (Generation step 2), then `/to-tickets` and `/implement` as usual. Looping the map straight into `/implement` skips that collapse and throws the linked detail away, so go straight to `/implement` only when the effort turned out genuinely small. In zen that small build is still Generation's [light path](../../zen/playbooks/generation.md#light-path), with its yes.

## Codebase health

Not feature work, just upkeep.

- **`/improve-codebase-architecture`** is the [Refactoring](../../zen/playbooks/refactoring.md) playbook. It runs whenever you have a spare moment to keep the codebase good for agents to operate in. It surfaces **deepening opportunities**; picking one _generates an idea_ you can take into the main flow at `/grill docs` (Matt's `/grill-with-docs`). It's the survey that finds the candidates; **`/codebase-design`** (below) is the bench you design the chosen one on.

## Vocabulary underneath

Two model-invoked references that run *beneath* the other skills, each the single source of truth for its vocabulary. Reach for them directly when the **words**, not the process, are the problem; or let the skills above pull them in.

- **`/domain-modeling`** ([`domain-modeling`](../../domain-modeling/SKILL.md)): sharpen the project's *domain* language: challenge a fuzzy term, resolve an overloaded word ("account" doing three jobs), record a hard-to-reverse decision as an ADR. It's the active discipline `/grill docs` (Matt's `/grill-with-docs`) drives to keep `GLOSSARY.md` a clean glossary.
- **`/codebase-design`** is the deep-module vocabulary (module, interface, depth, seam, adapter, leverage, locality) for designing a module's *shape*: a lot of behaviour behind a small interface at a clean seam. In zen it lives in [`architect`](../../architect/SKILL.md). `/tdd` and `/improve-codebase-architecture` both speak it.

## Phase boundaries

A **phase** is a chunk of work inside a session: the grilling, the implementation, the QA. At the **boundary** between two of them you have five options, and picking between them is the fuzziest decision in this whole map:

- **Continue**: stay put. Costs nothing, loses nothing.
- **`/clear`**: empty the window, when nothing here matters to what's next.
- **`/handoff`** writes a portable markdown file. Narrow: only for a **new harness**, a **new directory**, a **colleague**, or forking a side task **mid-phase**. What it buys is portability. In zen it is the [handoff](../../zen/playbooks/pause-safely.md#handoff-a-checkpoint-that-travels) of Pause safely.
- **Subagent**: send a tightly-scoped task to its own window and get a report back. In zen this is a worker, per [Subagents](../../zen/references/subagents.md).
- **`/compact`** compresses this context and seeds a fresh session with it. The **default**, at the bottom of the tree rather than the first reach.

Read [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) for the ordered tree: the five questions, the reasoning behind each branch, and why the primary-source cost makes **Continue** the one to rule out first. Make the decision **at** a boundary; mid-phase, continue or split the rest into subagents.

## Standalone

Off the main flow entirely.

- **`/grill me` (Matt's `/grill-me`)**: the same relentless interview as `/grill docs` (Matt's `/grill-with-docs`), but **stateless**: it saves nothing locally and builds no `GLOSSARY.md`. Reach for it when you are **not working in a working directory** (sharpening a plan, a design, a piece of writing, anything with no repo under it). If you are in a working directory, use `/grill docs` (Matt's `/grill-with-docs`) instead: it runs the same interview and leaves a paper trail, so it is strictly the better one. Both are [`/grill`](../../grill/SKILL.md) in zen.
- **`/grill`** (Matt's **`/grilling`**) is the interview primitive itself: rounds, the frontier, facts are the agent's job and decisions are yours. `/grill me` (Matt's `/grill-me`) and `/grill docs` (Matt's `/grill-with-docs`) are the two named ways in, and `/triage`, `/wayfinder` and `/improve-codebase-architecture` all run it internally. Reach for it directly only when you want the interview with no wrapper around it.
- **`/prototype`** is a small, throwaway program that answers one design question: does this state model feel right, or what should this UI look like. Throwaway is a constraint on how the code is written, not a promise to destroy it: the answer folds into the real code, and the prototype itself is kept as a **primary source** on a `prototype/<name>` branch out of main, pointed at from the implementation issue. It's the detour in step 2 of the main flow, but reach for it any time a design question is hard to settle on paper. The playbook is [Prototype](../../zen/playbooks/prototype.md).
- **`/research`**: delegate reading legwork to a **background agent** (a zen subagent): it investigates a question against **primary sources**, then leaves a cited Markdown file in the repo. Keep working while it reads. The file it produces is something to take *into* the main flow at `/grill docs` (Matt's `/grill-with-docs`), since research feeds the thinking rather than replacing it. The playbook is [Investigation](../../zen/playbooks/investigation.md).
- **`/to-questionnaire`** ([`to-questionnaire`](../../to-questionnaire/SKILL.md)) comes in when the thing blocking you isn't in your head or the codebase but in **someone else's**, and it writes them a questionnaire to fill in. It's the inverse of `/grill me` (Matt's `/grill-me`): instead of interviewing you about the subject, it interviews you about the **send** (who it's going to, what you need back) and aims the questions at the gap. What comes back is material for `/grill docs` (Matt's `/grill-with-docs`) or `/to-spec`.
- **`/wizard`** ([`wizard`](../../wizard/SKILL.md)) is for the steps only a **human** can take: provisioning infrastructure, setting up credentials or CI secrets, clicking through an unfamiliar third-party dashboard, running a one-off migration or cutover. It generates an interactive bash script that opens each URL, captures each value, and writes it into `.env` and GitHub secrets, so the procedure stops being something you re-explain to an agent every time. Model-invoked, so the agent reaches for it the moment it hits a wall only you can pass. If the agent could just do it itself, it should; this is for where a human is genuinely in the loop.
- **`/wait-what`** is the corrective for a message that didn't land; in zen it is part of [`/bro`](../../bro/SKILL.md). Use it mid-conversation, inside any other skill, and the agent re-pitches what it just said with the context you were missing, in plain English, using the `GLOSSARY.md` vocabulary. It works after the fact; `/grill docs` (Matt's `/grill-with-docs`) is the upfront cure, because a shared language agreed early is what stops the jargon arriving at all.
- **`/teach`**: learn a concept over multiple sessions, using the current directory as a stateful workspace. In zen it is a mode of [`/teach`](../../teach/SKILL.md).
- **`/writing-for-agents`** is the reference for writing documents agents consume: skills, AGENTS.md, pointed-at docs. In zen it lives in the [Authoring a skill](../../zen/playbooks/authoring-a-skill.md) playbook.
- **`/scaffold-exercises`** ([`scaffold-exercises`](../../scaffold-exercises/SKILL.md)) is the one Matt keeps in his misc folder, for course exercise directories.

## Precondition

**`/zen-setup`** sets up the optional tracker mirror in zen; nothing else needs setup. Matt's **`/setup-matt-pocock-skills`**: run before your first engineering flow to configure the issue tracker, triage labels, and doc layout the other skills assume. Custom issue trackers also work. In zen the doc layout is [layout](../../zen/references/layout.md), the tracker is an optional mirror of `.work/backlog`, and [`/zen-setup`](../../zen-setup/SKILL.md) offers the setup.

## Flows, not skills

The skill's leading word is **flow**, a path *through* the skills rather than a single skill. When you name your situation, the router places you at a step on a flow. That is a different answer from "here is the skill that matches your keywords". There are five kinds of route, and the sections above describe them in full:

- **The main flow**, idea to ship. Grill, spec, tickets, implement (one ticket at a time, or the whole task graph in parallel with `implement-spec`), review, then `retro`, which feeds what the build taught back into the agent's environment. It has two branches. One is a prototype detour, for when a question needs runnable code to settle it. The other is the spec-and-tickets split, which is only worth its cost when the build spans more than one session.
- **On-ramps**, for a situation that generates work and then merges onto the main flow: incoming bug reports, something broken, or an effort too foggy and too large to hold in one session.
- **Codebase health**, upkeep rather than feature work. `improve-codebase-architecture` surveys the code for deepening opportunities, and each one it finds re-enters the main flow as an idea.
- **Standalones**, which sit off every flow and which you use on their own: the prototype, the questionnaire, the research run.
- **A vocabulary layer underneath**, the two references the other skills pull in when the words rather than the process are the problem.

## The phase boundary

The skill's other key idea is the **phase boundary**. A phase is a chunk of work inside a session (the [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling), the implementation, the QA), and the boundary between two of them is the only place the question "what do I do with this context?" belongs. Mid-phase there is nothing to decide: continue, or split what is left into [subagents](https://www.aihero.dev/ai-coding-dictionary/subagent).

| Option | Take it when |
| --- | --- |
| **Continue** | The next phase wants this one verbatim, or you have [smart zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone) left. It is the only move that keeps the session as a [primary source](https://www.aihero.dev/ai-coding-dictionary/primary-source), so rule it out first |
| **`/clear`** | Everything behind you is disposable. The cheapest option, and you cannot undo it if you were wrong |
| **`/handoff`** | Something has to travel: a new [harness](https://www.aihero.dev/ai-coding-dictionary/harness), a new directory, a colleague, a side task forked mid-phase |
| **Subagent** | The task is scoped tightly enough to run with you [away from the keyboard](https://www.aihero.dev/ai-coding-dictionary/afk) |
| **`/compact`** | None of the above. It is the default, and the tree often ends here |

People often get two of these wrong, which is why the router gives the order and not only the list. `/handoff` looks like the general way to move between context windows, but it is not. All it gives you is portability. `/compact` is the last option in the tree, not the first, because each of the four options above it is cheaper or more precise.

## Prerequisites

The router names skills; it does not install them. Everything it points at has to be installed for the recommendation to be actionable, and it only knows the promoted skills in this repo. In zen every skill and playbook named here ships in `plugins/zen/skills`.

The tracker-dependent routes (triage, `to-spec`, `to-tickets`, `implement`) assume `setup-matt-pocock-skills` has already configured an issue tracker in the repo. The router recommends them even before that has happened. In zen they run on `.work/backlog` and `goal.md` with no tracker, and a tracker is an optional mirror.

## Common questions

**Isn't there just a list of the skills in the right order?**

People keep asking for one in the README. This skill is that list. A static table would say `wayfinder → to-spec → to-tickets → implement → code-review → retro` and be wrong for most situations. The important parts are the branches: is there a codebase, does the build span sessions, can talking settle this question. The cost is that the router is maintained by hand, so it lags behind the repo. `/grilling` shipped long before the router named it.

**It told me half the skills aren't installed.**

This is a known bug, and it is not fixed. Most of the skills the router routes you through set `disable-model-invocation: true`, which means the harness leaves them out of the skill list it injects into the agent's context. The agent reads that list as exhaustive and reports them missing. In one reported session, it declared the whole spec-and-tickets flow absent and rerouted to bare `/grilling` and `/tdd`. Sixteen of the plugin's twenty-seven skills carry the flag, so this is the common case rather than an edge. They are installed. Type the slash command anyway, or check the skills folder, `plugins/zen/skills`, which is the authority on what is present. In zen the `principle-*` skills set the flag, and zen reads them by path.

**It described a skill's behaviour, and the skill doesn't do that.**

This is also a real bug, and also not fixed. The router answers from its own one-line summary of each skill rather than from the skill. One detailed report tracked three instances in a single session, including a recommendation to skip `to-spec` based only on the summary "turn the thread into a spec". The router never opened `to-spec/SKILL.md`. In every case it verified only after the owner pushed back, and never on its own initiative. Skipping `to-spec` there cost a real seam check, and the tickets that came out undercounted the work. When the router states something about another skill that you will act on, ask it to open that `SKILL.md` first. The same applies to questions the map does not cover at all, such as whether to use [plan mode](https://www.aihero.dev/ai-coding-dictionary/agent-mode): that answer is the [model](https://www.aihero.dev/ai-coding-dictionary/model)'s inference, not something written down here.

**Why is it prose instead of a numbered checklist?**

It is a fair complaint. An open issue argues that most of the routing is deterministic and that the narrative makes it hard to scan. Nothing stops you asking for the compressed form: "just give me the sequence" gets you the sequence. The prose carries the conditional part: the branches, where a human decision is expected, and where to clear or compact between steps. A flat checklist drops exactly that.

**Can it route over my own skills, or another author's?**

No. Three separate proposals have asked for a router that reads your local `skills/` directory and recommends from whatever is installed. `ask-matt` is not that. It is a map of one set, maintained by hand, and it knows nothing about skills you wrote or installed from elsewhere. zen-help routes over zen's own skills and playbooks the same way; a project's own playbooks under `.agents/playbooks/` are found by the [Playbooks section](../../zen/references/procedure.md#step-2-pick-the-playbook) of `zen`.

**It told me to edit a SKILL.md.**

That advice is often correct, but the edit rarely lasts. Someone asked it how to make [implement](../../zen/playbooks/feature.md) close tickets, was told to add a line to the skill, and saw the problem at once. `npx skills update` overwrites the file, and the plugin install is read-only. Put standing behaviour in your own `CLAUDE.md` or `AGENTS.md`, or say it in the invocation. Changes you make in the request survive updates. People point the flow at Linear instead of GitHub this way, or ask it which open tickets could run in parallel. In zen a standing change to a playbook is a project playbook that extends it, and a standing rule is a line in `AGENTS.md`.

**It named a skill I don't have, or missed one I do.**

Check the changelog for a rename before assuming it is gone. `writing-great-skills` became [writing-for-agents](https://aihero.dev/skills-writing-for-agents) with no alias, `to-prd` became [to-spec](https://aihero.dev/skills-to-spec), and `pathfinder` became [wayfinder](https://aihero.dev/skills-wayfinder). Four skills were retired outright into the skills that absorbed them: `ubiquitous-language`, `design-an-interface`, `qa` and `request-refactor-plan`. If it misses a skill you have, that is the router's own lag, described above. [Matt's skill names](matts-skill-names.md) lists every one with its zen home.

## It's working if

- It ends by naming what to type and stops there, instead of starting the work itself.
- The route it gives back mentions where to clear or compact context and where you are expected to review, not just a list of skill names.
- Where two skills are close, it says which one and why the other is wrong for you.
- Any claim it makes about another skill's behaviour shows up in the trace as it reading that skill's `SKILL.md`.
- You recognise your own situation in what it hands back, rather than the nearest generic scenario.

## Where it fits

The router is a **standalone router** that sits over the whole set. It is never a step in a chain. It points into every chain, and the other pages link back to it so none of them has to redraw the graph. From here you most often land on [`grill`](../../grill/SKILL.md), the head of the main flow, or [triage](../../zen/playbooks/triage.md), the on-ramp for work that arrived rather than work you started.

It is a [secondary source](https://www.aihero.dev/ai-coding-dictionary/secondary-source) over the skills it describes. Where the router and a `SKILL.md` disagree, the `SKILL.md` is right.
