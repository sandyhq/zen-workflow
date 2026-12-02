### Wayfinding

**You own the map, not the build. Plan, don't do.** The map is a set of backlog notes written before any generation starts; the build comes after the owner's yes to one proposal.

A loose idea has arrived, too big for one agent session, and wrapped in fog: the way from here to the **destination** isn't visible yet. Wayfinding is about finding that way, not charging at the destination. This playbook charts the way as a **shared map** in the repo's backlog (mirrored on its issue tracker when it has one), then works its **decision tickets** (questions whose resolution is a decision, not slices of a build to execute) one at a time until the route is clear.

The destination varies per effort, and naming it is the first act of charting: it shapes every ticket. It might be a spec to hand off and iterate on, a decision to lock before planning starts, or a change made in place like a data-structure migration. The map is domain-agnostic: engineering work, course content, whatever fits the shape.

#### Plan, don't do

Wayfinder is **planning** by default: each ticket resolves a decision, and the map is done when the way is clear, with nothing left to decide before someone goes and does the thing. The pull to just do the work is usually the signal you've reached the edge of the map and it's time to hand off. An effort can override this in its **Notes**, carrying execution into the map itself, but absent that, produce decisions, not deliverables.

#### Refer by name

Every map and ticket is an issue (a backlog note, or the tracker issue that mirrors it), so it has a **name**: its title. In everything the owner reads (narration, the map's Decisions-so-far), refer to it by that name, never by a bare id, number, or slug. A wall of `#42, #43, #44` is illegible; names read at a glance. The id and URL don't vanish; a name wraps its link, but they ride _inside_ the name, never stand in for it.

#### The Map

The map is a single issue on this repo's issue tracker, labelled `wayfinder:map`, the canonical artifact. Its tickets are child issues of the map. In zen the issue is a backlog note ([layout](../references/layout.md) says where backlog notes live): the map is `.work/backlog/<map-slug>.md` and each ticket is a child note `.work/backlog/<map-slug>--<ticket-slug>.md` with `Parent:`, `Blocked by:`, `Claimed by:` and `Type:` lines under its title, in the shape of the **note** skill (`Kind: decision`, or `Kind: task` for a task ticket). A tracker issue mirrors the note and never replaces it. The sub-issues of the tracker become these backlog notes, and the committed notes outlive the generation until a later one lands them.

The map is an **index**, not a store. It lists the decisions made and points at the tickets that hold their detail; a decision lives in exactly one place, its ticket, so the map never restates it, only gists it and links.

**Where the map, its child tickets, blocking, and frontier queries physically live is tracker-specific** in Matt's skill. In zen they live in the committed notes under `.work/backlog/`, and a tracker only mirrors them ([layout](../references/layout.md#issue-tracker-and-domain-docs)). The issue tracker should have been provided to you. If not and the owner wants a mirror, tell the owner to run `/zen-setup` (Matt's `/setup-matt-pocock-skills`), zen's tracker-mirror setup. Consult the tracker doc's "Wayfinding operations" section for how _this_ repo expresses them. If no tracker has been provided, default to the local-markdown tracker: in zen that is `.work/backlog/`.

##### The map body

The whole map at low resolution, loaded once per session. Open tickets are **not** listed: they are open child issues, found by query.

```markdown
## Destination

<what reaching the end of this map looks like: the spec, decision, or change this effort is finding its way to. One or two lines; every session orients to it before choosing a ticket.>

## Notes

<domain; skills every session should consult; standing preferences for this effort>

## Decisions so far

<!-- the index: one line per closed ticket, enough to judge relevance, then zoom the link for the detail the ticket holds -->

- [<closed ticket title>](<link>): <one-line gist of the answer>

## Not yet specified

<!-- see "Fog of war": in-scope fog you can't ticket yet; graduates as the frontier advances -->

## Out of scope

<!-- see "Out of scope": work ruled beyond the destination; closed, never graduates -->
```

##### Tickets

Each ticket is a **child issue** of the map. Matt's skill makes the tracker's issue id its identity; in zen the child note's slug is its identity, and the issue id lives only on the mirror. Its body is the question, sized to one 100K token agent session:

```markdown
## Question

<the decision or investigation this ticket resolves>
```

Each ticket carries a `wayfinder:<type>` label, one of `research`, `prototype`, `grilling`, `task` (see [Ticket Types](#ticket-types)). `wayfinder:` labels are the only labels a map and its tickets carry, never a triage label like `ready-for-agent`: they are decisions, not implementation work.

A session **claims** a ticket by committing the `Claimed by:` line in its child note, naming the dev driving the map, **first**, before any work, so concurrent sessions skip it. Then the mirror assigns the issue to that dev. In Matt's skill that assignee _is_ the claim; in zen the committed line is: an open note with no `Claimed by:` line is unclaimed, whatever the tracker shows.

Blocking is the child note's `Blocked by:` line, and the frontier is computed from the committed notes, never from tracker state. On the mirror, blocking uses the tracker's **native** dependency relationship: essential because it renders the frontier _visually_ in the tracker's own UI, so the owner sees what's takeable without opening the map. Only a tracker that lacks native blocking falls back to a body convention. A ticket is **unblocked** when every ticket blocking it is closed; the **frontier** is the open, unblocked, unclaimed children, the edge of the known.

The answer isn't part of the body; it's recorded on resolution (see [Work through the map](#work-through-the-map)). Assets created while resolving a ticket are linked from the note (and its mirror issue), not pasted in.

#### Ticket Types

Every ticket is either **HITL** (human in the loop, worked _with_ a human who speaks for themselves) or **AFK**, driven by the agent alone. A HITL ticket only resolves through that live exchange; the agent never stands in for that human's side of it (a grilling agent that answers its own questions has broken this).

- **Research** (AFK): Reading documentation, third-party APIs, or local resources like knowledge bases to surface a fact a decision waits on. Resolved by a subagent that calls the Skill tool with "research" (in zen, it runs the research step of the [Investigation](investigation.md) playbook). Use when knowledge outside the current working directory is required.
- **Prototype** (HITL): Raise the fidelity of the discussion by making a cheap, rough, concrete artifact to react to (an outline, a rough take, a stub, or UI/logic code) by running the [Prototype](prototype.md) playbook. Links the prototype as an asset. Use when "how should it look" or "how should it behave" is the key question.
- **Grilling** (HITL): Conversation. The default case. Always call the Skill tool twice (in zen, read the [grill](../../grill/SKILL.md) and [domain-modeling](../../domain-modeling/SKILL.md) skills by path), for "grilling" and "domain-modeling".
- **Task** (HITL or AFK): Manual work that must happen before a _decision_ can be made: nothing to decide, prototype, or research, but the discussion is blocked until it's done. Signing up for a service so its API can be judged, provisioning access, moving data so its shape can be seen. This is the one type that _does_ rather than decides, and it earns its place by unblocking a decision, not by delivering the destination. The agent drives it alone where it can (AFK); otherwise it hands the owner a precise checklist (HITL). Resolved when the work is done; the answer records what was done and any resulting facts (credentials location, new URLs, row counts) later tickets depend on.

#### Fog of war

The map is _deliberately_ incomplete: don't chart what you can't yet see. Beyond the live tickets lies the **fog of war**: the dim view of decisions and investigations you can tell are coming but can't yet pin down, because they hang on questions still open. Resolving a ticket clears the fog ahead of it, graduating whatever's now specifiable into fresh tickets, one at a time, until the way to the destination is clear and no tickets remain.

The map's **Not yet specified** section is where that dim view is written down: the suspected question, the area to revisit later. It's the undiscovered frontier _toward_ the destination: everything here is in scope, just not sharp enough to ticket. Write as loosely or as fully as the view allows; it doubles as a signpost for collaborators reading where the effort is headed.

**Fog or ticket?** The test is whether you can state the question precisely now, _not_ whether you can answer it now.

- **Ticket when** the question is already sharp, even if it's blocked and you can't act on it yet.
- **Not yet specified when** you can't yet phrase it that sharply. Don't pre-slice the fog into ticket-sized pieces: it's coarser than a ticket, and one patch may graduate into several tickets, or none, once the frontier reaches it.

**Not yet specified** excludes what's already decided (Decisions so far), what's already a live ticket, and what's out of scope (the next section).

#### Out of scope

Fog only ever gathers _toward_ the destination. The destination fixes the scope, so work beyond it is **out of scope**: it isn't fog, and it doesn't belong in **Not yet specified**. It gets its own **Out of scope** section on the map: work you've consciously ruled out of _this_ effort. Scope, not sharpness, lands it here.

Out-of-scope work never graduates (the frontier stops at the destination), so it returns only if the destination is redrawn, and then as a fresh effort, not a resumption.

Ruling something out of scope is a scoping act, not a step on the route. When a ticket that already exists turns out to sit past the destination (mis-scoped in while charting, or exposed by a resolution), **close it** (a closed ticket is unambiguously off the frontier) and leave one line in the **Out of scope** section: the gist plus why it's out of scope, linking the closed ticket. It stays out of **Decisions so far**, which records the route actually walked; a scope boundary isn't a step on it.

#### Invocation

Two modes. Either way, **never resolve more than one ticket per session**, with the exception of research tickets.

##### Chart the map

The owner invokes with a loose idea.

1. **Name the destination.** Read the [grill](../../grill/SKILL.md) and [domain-modeling](../../domain-modeling/SKILL.md) skills by path, for "grilling" and "domain-modeling", to pin down what this map is finding its way to: the spec, decision, or change. The destination fixes the scope, so it's settled first.
2. **Map the frontier.** Grill again, **breadth-first** this time: fan out across the whole space rather than deep on any one thread, surfacing the open decisions and the first steps takeable now. **If this surfaces no fog** (the way to the destination is already clear, the whole journey small enough for one session), you don't need a map. Stop and ask the owner how they'd like to proceed.
3. **Create the map** (label `wayfinder:map`): Destination and Notes filled in, Decisions-so-far empty, the fog sketched into **Not yet specified**.
4. **Create the tickets you can specify now** as child notes of the map and commit them; a note has its slug from the start, so its `Blocked by:` lines can name it at once. On a mirror, create the child issues, then wire blocking edges in a **second pass** (issues need ids before they can reference each other). Write cross-references in that pass too, with real ids: a placeholder `#<n>` auto-links to an unrelated issue. Wiring sorts them into the frontier and the blocked; everything you can't yet specify stays in the fog: the **Not yet specified** section.
5. **Fire the research subagents.** For each `research` ticket you just created, spin up a subagent (zen delegation, per [Subagents](../references/subagents.md), in its own worktree) with a fresh context window that runs the research step of [Investigation](investigation.md) to resolve it in parallel, capturing its findings on a throwaway `research/<name>` branch with a context pointer from the ticket. Open no PR: it is never merged. A worker never pushes ([layout](../references/layout.md#roles)), so the branch stays local unless the owner says to push it, and the context pointer names the branch and its commit.
6. Stop: charting is one session's work; it hand-resolves nothing.

##### Work through the map

The owner invokes with a map (URL, number, or backlog slug); a URL or number resolves to the backlog note it mirrors. A ticket is **optional**: without one, you pick the next decision, not the owner.

1. Load the **map**: the low-res view, not every ticket body.
2. Choose the ticket. If the owner named one, use it. Otherwise take the first frontier ticket in order. **Claim it**: commit your `Claimed by:` line in its note before any work, then assign it to yourself on the mirror.
3. Resolve it as the type its `wayfinder:<type>` label names (see [Ticket Types](#ticket-types)); in zen that is the note's `Type:` line, which the label mirrors. Read the label, not just the body: the body never states the type. **Zoom**: fetch the full body of any linked or closed ticket on demand; read whichever skills the `## Notes` block names. If in doubt, call the Skill tool twice (read the [grill](../../grill/SKILL.md) and [domain-modeling](../../domain-modeling/SKILL.md) skills), for "grilling" and "domain-modeling".
4. Record the resolution in git first: write the answer under `## Answer` in the child note, **close** the note there with a `Closed: <YYYY-MM-DD>` line under its title, and **append a context pointer** to the map's Decisions-so-far that links the note. Commit. Then mirror it: post the answer as a **resolution comment** and **close** the issue.
5. Add newly-surfaced tickets (create-then-wire); graduate any fog the answer has made specifiable, clearing each graduated patch from **Not yet specified** so it lives only as its new ticket. If the answer reveals that a ticket (this one or another) sits beyond the destination, **rule it out of scope** rather than resolving it on the route. If the decision invalidates other parts of the map, update or delete those tickets.

The owner may run unblocked tickets in parallel, so expect other sessions to be editing the notes and the tracker concurrently: pull before you claim, and let the committed `Claimed by:` line settle a race.

#### When to use it

`wayfinder` takes an effort too big for one agent [session](https://www.aihero.dev/ai-coding-dictionary/session). This is an idea whose **destination** you can name but whose route you cannot yet see. Wayfinder charts it as a shared **map** of **decision tickets** on your issue tracker, then resolves the tickets one at a time until the route is clear.

It plans and does not build. Every ticket asks a question, and the answer is a decision, not a slice of a build. The map is finished when nothing is left to decide before someone builds the thing. This rule separates a wayfinder ticket from an ordinary implementation [ticket](https://www.aihero.dev/ai-coding-dictionary/ticket), and it is the rule agents break most often. When the map clears, wayfinder hands off and does not continue into code.

##### When to reach for it

You invoke this by typing `/wayfinder` (Matt's command; in zen, ask `/zen` to chart the way, which runs this playbook); the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own.

It is the heaviest flow in the set, so the trigger is narrow. The effort must be larger than one agent session can hold, and the route to the destination must be unclear. The split is session count: `/grill-with-docs` for single-session planning, `/wayfinder` for multi-session planning. In zen those are `/grill docs` and this playbook through `/zen`.

| What you have in front of you | What to run |
| --- | --- |
| A well-scoped feature you can settle in one sitting | [grill-me](https://aihero.dev/skills-grill-me), or [grill-with-docs](https://aihero.dev/skills-grill-with-docs) when there is a codebase |
| A greenfield project, or a build spanning many sessions, with the route still unclear | `/wayfinder` |
| A thread where the deciding is already done | [to-spec](https://aihero.dev/skills-to-spec): skip straight past the map |
| A cleared wayfinder map | [to-spec](https://aihero.dev/skills-to-spec), then [to-tickets](https://aihero.dev/skills-to-tickets) and [implement](https://aihero.dev/skills-implement) |
| An existing session that has already grown too big | say "hand off to `/wayfinder`" ([handoff](https://aihero.dev/skills-handoff) bridges into a map as well as out of one) |

Greenfield is not a requirement. People use wayfinder routinely on legacy and half-built codebases, and it can be more useful there, because much of the fog is "what is already true here" rather than "what should we do".

##### Prerequisites

The map and its tickets live on the repo's issue tracker, so wayfinder needs the tracker setup from [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills). In zen they live in `.work/backlog/` and need no setup; `/zen-setup` adds the optional mirror. That step writes a "Wayfinding operations" section. The section describes how to express the map, its child tickets, blocking edges, and frontier queries on GitHub, GitLab, or local markdown. Wayfinder finds that doc through the pointer in your `CLAUDE.md` / `AGENTS.md`, not at a fixed path. With no tracker configured, it falls back to local markdown files.

The tracker does real work. Its native blocking links show the frontier in the tracker's own UI. On a tracker without native dependency links (a self-hosted Gitea, say), wayfinder infers blockers from the map text. That works, but you must supervise it more closely.

In zen the cleared map hands off to [Generation](generation.md) step 2 (Frame): the destination and the decisions become the goal, its promises and its plan, and the owner answers one proposal. Do not run the build inside the map.

#### Guide

The [wayfinding guide](../references/wayfinding/guide.md) explains the map, the fog, the frontier and the four ticket types for people, and answers the questions users ask most, with the signs that it is working.

**Reply:** the destination, the map's path and the tickets by name with their types and blocking edges, what sits in the fog, and the one ticket that is next on the frontier.
