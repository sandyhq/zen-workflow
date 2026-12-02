# Goal template

Copy this into `.work/goal.md` at the start of a generation and fill every section. TBD, TODO and N/A stand only where the owner chose to skip a section. [Layout](layout.md) says where the file lives and who writes it; the [Generation playbook](../playbooks/generation.md) says when each section changes. `generation.mjs` reads the file from the commit at `HEAD`, never from the working tree, so commit each change before you rely on it.

Keep the section names and the line shapes below: the script matches them. Write every other word for the owner.

```markdown
# <the goal in one line, in the owner's words>

Branch: <the branch this generation lives on>
Base: <the branch it merges into>
Scope: <minimal, sensible, or broad>
Assurance: <quick, standard, or certain>
Review: <yes, or leave the line out: no review below assurance certain>
Initiative: <the goal in docs/vision.md this epic serves; leave the line out when there is none>

## Goal

<What the owner asked for, quoted where the wording matters, and what it is for.>

## Problem Statement

<Spec sections, from here to Testing Decisions and Further Notes: only when the work spans several sessions. See The spec below.>

## Solution

## Implementation Decisions

## Testing Decisions

## Stories

### S1 <the story in a few words>

As <an actor>, I want <a feature>, so that <a benefit>.

1. Given <a state>, when <an action>, then <a result the owner can see> — check: `<a command that exits 0 when the criterion holds, run from the top of a clean checkout>`
2. Given <a state>, when <an action>, then <a result only the owner can judge> — owner: <what the owner looks at>

### S2 ...

## Not doing

- <scope you leave out on purpose, and why>

## Further Notes

## Plan

- [ ] 1. <step> — story: <S1, S2> — <the doer its playbook calls for: a delegate with its model, or the lead> — <the playbook it runs> — files: <path or glob>, … — blocked by: <step numbers, or none> — <AFK or HITL>
  - [ ] <a subtask: one checklist line under its step>
- [ ] 2. ...

## Receipts

## Where it stands

<Two or three lines: the step you are on, what is verified, what is open. Rewrite them at every commit.>

## Lessons
```

## Line shapes

- **Review.** Only the owner sets `Review: yes`, which adds a review round below assurance certain; certain always reviews. A missing `Review:` line means no review below certain.
- **Levels.** `Scope:` and `Assurance:` carry the levels the owner set, as [scope.md](scope.md) defines them. Each is one level name.
- **Mine.** Write `(mine)` after the number of a promise or a plan step you added on your own, so the owner sees it in the proposal (scope: sensible), for what the change breaks only; at broad, also for steps of its own. It needs its own yes, per [scope.md](scope.md#ideas-not-built). At minimal you add none.
- **Story.** `### S<n> <title>` under `## Stories`, then one `As <actor>, I want <feature>, so that <benefit>.` line, then its acceptance criteria. Write one story per thing the owner asked for, never one they did not.
- **Promise.** Each acceptance criterion is a promise: a numbered line under its story, `Given …, when …, then …`, that ends in `— check: <command in backticks>` or `— owner: <what the owner looks at>`. Its id is `S<n>.<k>`, the story and the line's place in it; `generation.mjs check` reports each story, and the story fails when one of its criteria fails. A command has no backtick inside it; put a longer check in a script under `.work/checks/` and call the script. A goal.md written before stories, with numbered promises under `## Done when`, still runs as it did.
- **Story link.** `— story: S<n>, …` names the stories a plan step serves. `generation.mjs status` warns about a step without a story and a story without a step.
- **Subtask.** An indented `  - [ ] ` line under a plan step. Subtasks are the step's checklist; only the step's own tick counts.
- **Files.** `— files: <path or glob>, …` lists the files the step may change. A file the branch changes that no step names fails the scope fence.
- **Plan step.** `- [ ] <n>. ` before the step, `- [x] <n>. ` once its verification passed. Tick inside `## Plan` only, never a promise. Name in the plan each existing test the change affects, so its update is a planned step.
- **Blocked by.** A plan step that waits on others ends in `— blocked by: <n>, <n>`: its **blocking edges**, the other steps that must complete before it can start. `— blocked by: none` (or no such field) means it can start immediately. The steps are not a list; they are a **task graph**, and the steps whose blockers are all ticked are the **frontier**. For a purely linear chain that means top to bottom. Number the steps in dependency order, blockers first. The rules for slicing steps and drawing edges are in the [Multi-phase plan playbook](../playbooks/multi-phase-plan.md#vertical-slices).
- **AFK or HITL.** `AFK` (away from keyboard) marks a step a worker builds with no human in the loop: agent-grabbable by construction, the `ready-for-agent` role when the work is mirrored to a tracker. `HITL` (human in the loop) marks a step a person drives by hand, the `ready-for-human` role: worked **sequentially by hand**, in a fresh context per step, not handed to parallel agents. A HITL step never makes the build wait on the owner for a decision; a decision belongs in the proposal. A step only a human can do (a login, a console, a purchase) gets a guided script from the **wizard** skill.
- **Doer.** The doer the owner approved with the plan, with its playbook, decides who runs a step; the blocking edges decide only when it is ready. In Build only a worker-owned `AFK` step fans out to an implementer. A step whose doer is the lead runs in the lead. A `HITL` step stays visible and unticked on the frontier, for the owner (the **wizard** skill can drive it), while the independent steps continue.
- **Receipt.** One line per yes, quoting the owner: `- yes to the proposal at <sha>: owner, <YYYY-MM-DD>: "<their words>"`. The other kinds are `yes to the change at` (scope changed after the proposal) and `yes to the result at`. `<sha>` is the commit the owner answered. Append each receipt below the last one. A receipt ends at its closing quote; notes go in `## Where it stands`.
- **Lesson.** A `- ` line that ends in `— check: <command in backticks>` or `— no check: <reason>`. `none: <reason>` stands for no lesson.

## The spec

When the build is too big for one agent session and must be split across several, the first sections of `goal.md` (Problem Statement to Testing Decisions, Not doing and Further Notes) are its **[spec](https://www.aihero.dev/ai-coding-dictionary/spec)** (folded from Matt Pocock's `to-spec`). Matt's `to-spec` turns the conversation you have just had into a **spec**, and publishes it to your issue tracker as a single issue; zen's Frame only writes it into `goal.md`, and the issue is its mirror, published after the owner's yes to the proposal. When you reach for it, the deciding is already done. The spec takes the current conversation context and codebase understanding and produces a spec in Frame, [Generation step 2](../playbooks/generation.md). Do NOT interview the owner while you write it; just synthesize what you already know. Grilling, when Frame needs it, runs in rounds before you write, and the proposal is the one place the owner answers.

The issue tracker and triage label vocabulary should have been provided to you when the repository mirrors its work to a tracker ([Layout](layout.md#issue-tracker-and-domain-docs)). If not, tell the owner to run `/zen-setup` (Matt's `/setup-matt-pocock-skills`) when the owner wants a mirror. Without one, `.work/goal.md` is the whole record.

### Process

1. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the spec, and respect any ADRs in the area you're touching.

2. Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better - the ideal number is one.

Check with the owner that these seams match their expectations: they stand under `## Testing Decisions` in the proposal, and the owner's yes confirms them. Nothing asks about seams mid-build.

3. Write the spec using the template below, in `goal.md`. Matt's skill then publishes it to the project issue tracker and applies the `ready-for-agent` triage label - no need for additional triage. In zen Frame publishes nothing. After the owner's yes to the proposal, a repository that mirrors its work publishes the spec as a parent issue that no agent runs, with no `ready-for-agent` label; readiness labels go only on the approved plan steps ([Multi-phase plan](../playbooks/multi-phase-plan.md#publishing)).

### Sections

- **Problem Statement.** The problem that the user is facing, from the user's perspective.
- **Solution.** The solution to the problem, from the user's perspective.
- **Stories.** `## Stories` holds the user stories and their acceptance criteria, in the line shapes above. Each story reads `As an <actor>, I want a <feature>, so that <benefit>`. For example: `As a mobile bank customer, I want to see balance on my accounts, so that I can make better informed decisions about my spending`. At scope broad, list them extensively, covering all aspects of the feature (scope: broad).
- **Implementation Decisions.** A list of implementation decisions that were made. This can include:
  - The modules that will be built/modified
  - The interfaces of those modules that will be modified
  - Technical clarifications from the developer
  - Architectural decisions
  - Schema changes
  - API contracts
  - Specific interactions

  Do NOT include specific file paths or code snippets. They may end up being outdated very quickly. (The plan steps name the files they change; the spec does not.)

  Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the decision it encodes and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.
- **Testing Decisions.** A list of testing decisions that were made. Include:
  - A description of what makes a good test (only test external behavior, not implementation details)
  - Which modules will be tested
  - Prior art for the tests (i.e. similar types of tests in the codebase)
  - The seams from step 2
- **Out of Scope** is `## Not doing`: a description of the things that are out of scope for this spec.
- **Further Notes.** Any further notes about the feature.

### When to write one

Write the spec when the build is too big for one agent session and must be split across several. That is the whole trigger:

| Where you are | What to run |
| --- | --- |
| You haven't decided anything yet | the **grill** skill first, in Frame ([grill-with-docs](https://aihero.dev/skills-grill-with-docs)) |
| Decided, and the work fits one [context window](https://www.aihero.dev/ai-coding-dictionary/context-window) | the [Feature](../playbooks/feature.md) playbook ([implement](https://aihero.dev/skills-implement)): skip the spec |
| Decided, and the work spans several sessions | the spec, then plan steps sliced per [Multi-phase plan](../playbooks/multi-phase-plan.md) ([to-tickets](https://aihero.dev/skills-to-tickets)) |
| A [wayfinder](https://aihero.dev/skills-wayfinder) map has cleared | the spec, written in Frame from the committed map note (`.work/backlog/<map-slug>.md`) and the decision notes its Decisions-so-far links, per the Wayfinding playbook (Matt's skill writes it from the map issue, `#<map_issue>`) |

`to-spec` publishes the spec as an issue, so [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) must first configure a tracker and the triage-label vocabulary for this repo; in zen the spec lives in `goal.md` and a tracker issue is its mirror. Either kind of tracker works for the mirror: a real tracker like GitHub, or local markdown files, which work with no extra setup ([Layout](layout.md#issue-tracker-and-domain-docs)).

### The spec is a decision record

The spec exists because context windows end. You settled many things while [grilling](https://www.aihero.dev/ai-coding-dictionary/grilling): the shape of the solution, the choices you argued through, and what you deliberately refused. All of that is in one conversation that you are about to clear. The spec keeps it.

So the spec does not validate or decide anything. It records what you decided, in your project's own vocabulary, so a fresh session can pick up the work without you explaining it again. If the spec states something the owner never said, that is a defect. It starts writing instead of asking a new round of questions. The spec records decisions already made; it is not a place to make new ones. It synthesises what is known (from the thread, the codebase, your `GLOSSARY.md` and ADRs).

### Seams before prose

Before it writes anything, the spec sketches the **seams** where the feature will be tested, and the proposal checks them with the owner. It prefers existing seams to new ones, and picks the highest seam it can. The ideal number of seams for a change is one.

Other skills use those agreed seams later. The **tdd** skill ([tdd](https://aihero.dev/skills-tdd)) works only at seams you agreed in advance. The review ([Generation step 6](../playbooks/generation.md), the Spec axis of **thermos**, [code-review](https://aihero.dev/skills-code-review)) reviews the diff against the spec, so a seam nobody agreed to shows up as a review finding. Both connections go through this document. That is why you should take the seam conversation seriously here, and not leave it for implementation.

### Common questions

**Where did `/to-prd` go?**
It is Matt's `to-spec`, renamed in v1.1, and here it is this section. "Spec" is now the one term used throughout, and the old `to-prd` slug no longer works in Matt's set, so reinstall under the new name there; zen has no slug for it. The old vocabulary is replaced by the pair *spec* and *tickets*. The spec is the destination and the decisions that fix it. The [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket), zen's plan steps, are the steps that get there. If you change direction, delete the unfinished tickets and keep the spec.

**Why doesn't the mirrored spec get the `ready-for-agent` label?**
In Matt's skill it does. The label means "no further triage needed": the document is complete enough for an agent to work from. It marks an input, not a work order. But [AFK](https://www.aihero.dev/ai-coding-dictionary/afk) agents that poll for `ready-for-agent` cannot see that difference. They will try to build the whole spec in one run instead of picking up the ticket slices. This is the most-reported problem with the skill. Matt's workaround, until it changes, is to exclude the parent spec explicitly in your AFK agent's prompt, or remove the label after the plan steps are published. Zen never applies it to the spec: the mirrored parent is not runnable, and only the approved plan steps carry a readiness label.

**Why not go straight from grilling to plan steps and skip the spec?**
Often you should. The spec is worth its step only on multi-session work. Its value is that the tickets are disposable and the spec is not. Each ticket is sized for one fresh context window and then gets deleted or closed, while the spec stays as the one place that records the reasoning behind them. On a single-session change, that gives you nothing, and you pay for an extra synthesis step where the [model](https://www.aihero.dev/ai-coding-dictionary/model) can drift. Go from grilling to the build.

**A wayfinder map just finished. What does the spec start from?**
Give Frame the committed map note (`.work/backlog/<map-slug>.md`) and the decision links in its Decisions-so-far, not the individual decision tickets one by one (Matt's skill gives it the main map issue, `#<map_issue>`, which in zen only mirrors the note). Wayfinding produces decisions spread across a map, not deliverables. The spec collapses them into one document you can build from. If you loop the map straight into the build, you lose that step.

**Is the spec for the owner to review, or is it just for the agent?**
Mostly for the agent, and it reads that way: complete, dense, and full of references. The owner reads the seams and the out-of-scope section in the proposal. In those two places, a wrong decision is cheapest to catch now and most expensive to find later. People do complain about reading the whole thing, and there is no summary mode; the proposal's opening consequence is the summary. But if the spec surprises the owner, the grilling was too shallow; the spec is not too long.

**Do I keep the spec frozen once tickets start, or let the agent rewrite it?**
Nothing keeps it in sync. In practice it is a snapshot of what you knew at that moment, and it goes out of date the first time implementation teaches you something. A change to a promise still needs a `yes to the change`. Treat it as disposable after the work ships: the close removes `goal.md`. Your `GLOSSARY.md` and ADRs are the files meant to last. If you learn something during implementation that should last, put it there, not in an edited spec.

**My work is a refactor or a module boundary, not a feature. Does the template fit?**
Less well, and this is a known limitation. The template relies heavily on user stories, which do not fit architectural work. You end up writing stories nobody asked for around decisions that are really about interfaces and invariants. Use the implementation-decisions and testing-decisions sections instead. Record the lasting architectural decisions as ADRs through the **domain-modeling** skill ([grill-with-docs](https://aihero.dev/skills-grill-with-docs)), not in the spec.

**Will it check the tracker for overlapping work, or cite the ADRs it's respecting?**
No to both, unless you do it. It reads and follows the ADRs for the area it touches, but it does not link them. It also does not search the tracker for overlapping issues before it writes, so a spec can duplicate work that someone already filed, and nothing warns you. If the area is busy, search the tracker and `.work/backlog/` yourself first.

**The plan steps couldn't read the spec: it kept truncating.**
A tracker issue may not return a very large spec in full, and there is no local copy to use instead. In zen the local copy is `goal.md`, so read it from git, never from the mirror. Without one, do not [clear](https://www.aihero.dev/ai-coding-dictionary/clearing) or [compact](https://www.aihero.dev/ai-coding-dictionary/compaction) between writing the spec and slicing it. Run them in the same window, and slicing never has to fetch the spec again.

### It's working if

- It starts writing instead of asking you a new round of questions.
- It shows you the seams before it writes, and proposes as few as it can.
- It uses your project's nouns, not generic product-management boilerplate.
- You remember making every decision in it. It invented nothing to fill a section.
- The out-of-scope section lists real things. The things you refused are usually the most useful lines on the page.

### Where it fits

The spec is a step in the main build chain, but only on the multi-session branch of it:

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

In zen that chain is one generation: Frame (grill, then the spec in `goal.md`, then the plan steps), Build (Feature per step), Review (thermos), Close (lessons). Upstream, the **grill** skill makes the decisions that this section only records, and a finished wayfinder map joins the chain here. Downstream, the plan steps ([to-tickets](https://aihero.dev/skills-to-tickets)) cut the spec into tracer-bullet tickets for the [Feature](../playbooks/feature.md) playbook ([implement](https://aihero.dev/skills-implement)) to build. When you're unsure which skill or flow fits, **zen-help** routes you ([ask-matt](https://aihero.dev/skills-ask-matt)).
