# Layout

This page is the one place that says where a generation's state, a project's knowledge, and an agent's memory live. Other pages link here and do not restate it.

## A generation's state: `.work/`, committed with the branch

A generation is one goal on one branch, from the owner's yes to the merge. Its state is committed on that branch, so a reviewer sees it in the PR and the next session reads it from git, in any harness.

```
.work/
  goal.md            the goal, its promises, plan, receipts and lessons (template: goal-template.md); removed by the close commit
  checks/            scripts that promise checks call, when a check is longer than one command; removed with goal.md
  backlog/<slug>.md  one finding found and not done; outlives the generation until a later one lands it
  memory.md          open threads and direction that span generations
  evidence.md        ignored by git: written by `generation.mjs check`
```

`.work/` may hold other tools' files. Touch only the names above, and decide that a file is a generation's by its name and content, never by whether git ignores it.

One worktree has one branch checked out, so it holds at most one generation. A worker's branch made from the generation's branch carries `goal.md` read-only: its `Branch:` line names the owner of the file.

## Roles

| Role | Works in | Writes | Never writes |
|---|---|---|---|
| lead | the generation's branch | `goal.md`, step ticks, receipts, lessons, the lineage file; pushes its branch and opens the PR | the merge |
| worker | its own worktree and branch | the code and docs its step names, local commits, its report as its last reply | `goal.md`, any push |
| owner | the chat | the intent, the answers to the proposal and the result, the merge | anything else |

A worker that needs a change outside its files reports it as text in its last reply for the lead, and does not make it. A worker without a shared `.git`, on another device or in the cloud, does only read-only or text steps, and its result goes in its last reply. Code steps go only to a worker that shares the clone.

## A project's knowledge: prescriptive and descriptive

| Kind | Default home | Changes when | Load |
|---|---|---|---|
| Prescriptive: what must hold | `AGENTS.md` (how agents work, Lessons), `docs/vision.md` (goals, non-goals, invariants), decisions in `docs/decisions/` | the owner decides | always |
| Descriptive: what is | `docs/README.md` (the parts and where each lives), one design page per part, contracts, glossary (`GLOSSARY.md` at the root, or a `GLOSSARY-MAP.md`) | the code changes; the generation that changed the code updates the page | the parts the goal touches |
| Record: what happened | one lineage file per generation in `lineage/`, the PRs | never after it is written | when asked why |

A repository that already has its own homes for these keeps them; `docs/README.md` names them. A fact has one home. Every other page links there (the **principle-one-home-per-fact** skill).

**Prescriptive pages.** A prescriptive page changes only with the owner's yes: through the plan the owner said yes to, through a `yes to the change`, or as a lesson at the close. A need for such a change found during the build becomes a backlog note, and the page stays as it was until the owner decides. Show the owner the diff of a change to a prescriptive page, or to any page the owner rewrote, in the proposal or the result before you write it. Where a prescriptive page and the code disagree, the page rules new work: fix the code, or the owner changes the page. The invariants in the vision are the owner's words, not yours. The vision holds the goals still ahead; a completed goal leaves it and lives in the lineage. A change to how agents work changes `AGENTS.md` in the same generation, through the plan or as a lesson.

**Descriptive pages.** A descriptive page says what is now. When a generation changes one, delete the sentences the change made false in the same edit, instead of appending a changelog line; what changed in a generation belongs in its lineage file. Update a page when an agent in the next session that does not know the change would work wrongly without it. When no page says what a part is for, write the page or leave none. An empty page stops the reader, while a missing one sends the reader to the code. When a page you load misses a fact or states one that no longer holds, say so in the result. When a page names a path that no longer exists, fix the reference in the branch or file a backlog note, and never fail a check on it. A test failure that depends on the environment, such as the OS or a runtime version, goes into the descriptive page for that environment. A fact worth its own topic gets a design page; a smaller one goes to the memory tier that fits it. A page past the size the repository sets for it gets a warning in the result, never an automatic edit. Split a prescriptive page that became a rulebook, and clean bloat in memory at the next close.

**Records.** A decision record is never edited; a new decision supersedes it and links to it. Decision records live in `docs/decisions/`, or in a repository's own `docs/adr/` where it already keeps them; they are superseded, never deleted. Unless the repository defines its own sizes, size a decision by what it costs to undo. An easy-to-reverse, local decision is a line in the log. One that is expensive to change or affects others is an ADR. One that is hard to reverse or touches customers, contracts or money is an RFC and then an ADR. A record above the smallest size names the owner as its approver. When `lineage/` grows too long to read, fold old records into one page per epoch that keeps each goal, its result and its lessons; the originals stay in git. Copies of third-party sources stay outside the repository, in a cache folder; the repository holds the link and why it matters.

## Work hierarchy

| Level | In git |
| --- | --- |
| Project | the repository, with `docs/vision.md` when it has one |
| Initiative | one goal in the vision, named by the `Initiative:` line of `goal.md`; optional |
| Epic | one generation: one `goal.md`, one branch |
| Story | `### S<n>` under `## Stories` in `goal.md`, with its Given/When/Then criteria |
| Task | a plan step, with `— story: S<n>` and `— files:` |
| Subtask | a checklist line under a plan step |
| Not planned yet | `.work/backlog/<slug>.md`, with a `Type:` line for the level it would take |

`generation.mjs tree` prints the levels as one tree. A tracker gets a one-way copy of the epic, its stories and its tasks (`generation.mjs publish`, the seed templates below); `generation.mjs drift` reports an issue edited there, and git is never written from the tracker.

## Issue tracker and domain docs

`.work/backlog/` is the home of work: a finding not done, and the open steps a generation leaves. `goal.md` is the home of the generation's spec and its plan steps. An issue tracker is an optional mirror of them, for a team or an AFK agent that reads the tracker. A tracker issue never replaces a backlog note or a plan step; when the two differ, the file in git rules.

Where a repository mirrors its work, three facts vary between repos, and they live as markdown files under `docs/agents/`, committed with the repository: where issues live, what the triage labels are called, and where the domain docs sit. The skills themselves are identical everywhere. They read `docs/agents/issue-tracker.md` at run time and do what it says. That is why the set is not tied to GitHub, and why you never edit a skill file to point it at another tracker. The `## Agent skills` block in `AGENTS.md` (or the `CLAUDE.md` that already exists) gives a one-line summary pointing at each file. The tracker step of `/zen-setup` writes them ([tracker setup](../../zen-setup/references/tracker-setup.md)); its seed templates are in [`tracker/`](tracker/):

| File | Holds | Seed template |
| --- | --- | --- |
| `docs/agents/issue-tracker.md` | where issues live and the commands for each operation | [GitHub](tracker/issue-tracker-github.md), [GitLab](tracker/issue-tracker-gitlab.md), [local markdown](tracker/issue-tracker-local.md), or the owner's prose for any other tracker |
| `docs/agents/triage-labels.md` | the strings used for the five canonical triage roles | [triage-labels.md](tracker/triage-labels.md) |
| `docs/agents/domain.md` | where `GLOSSARY.md` and decision records live, and the consumer rules for reading them | [domain.md](tracker/domain.md) |

**Local markdown.** The local template keeps issues under `.scratch/<feature-slug>/`. In zen the local tracker is the `.work/` homes: the spec is `.work/goal.md`, implementation tickets are its plan steps, and open work is `.work/backlog/<slug>.md`, one file per ticket, never a single combined file. A repository that already uses `.scratch/` keeps it. Don't use local markdown as a mirror if you use GitHub. They are alternatives, so pick one.

**Triage labels.** The five canonical roles are `needs-triage` (maintainer needs to evaluate this issue), `needs-info` (waiting on reporter for more information), `ready-for-agent` (fully specified, ready for an AFK agent), `ready-for-human` (requires human implementation) and `wontfix` (will not be actioned). A plan step's `AFK` and `HITL` ([goal template](goal-template.md#line-shapes)) mirror as `ready-for-agent` and `ready-for-human`; a mirrored spec is a parent that never gets a readiness label ([publishing](../playbooks/multi-phase-plan.md#publishing)). The [Triage playbook](../playbooks/triage.md) applies them.

**Wayfinding operations.** The [Wayfinding playbook](../playbooks/wayfinding.md) keeps its map as backlog notes. The map is `.work/backlog/<map-slug>.md`, holding the Destination, Notes, Decisions-so-far, Not yet specified and Out of scope sections. Each decision ticket is a child note `.work/backlog/<map-slug>--<ticket-slug>.md` with `Parent:`, `Blocked by:`, `Claimed by:` and `Type:` lines under its title. A session claims a ticket by committing its `Claimed by:` line before any work; a note is closed when it has its `## Answer` section and a `Closed: <YYYY-MM-DD>` line under its title, committed; the frontier is the open children whose blockers are all closed and that nobody claimed. On a tracker the map mirrors as one issue labelled `wayfinder:map`, each child note as a sub-issue of it (or an issue with `Part of #<map>` where the tracker has no sub-issues) labelled `wayfinder:<type>`, its `Blocked by:` line as a native blocking link, and its `Claimed by:` line as the assignee. The commands for each tracker are in the "Wayfinding operations" section of the seed templates ([GitHub](tracker/issue-tracker-github.md#wayfinding-operations), [GitLab](tracker/issue-tracker-gitlab.md#wayfinding-operations), [local markdown](tracker/issue-tracker-local.md#wayfinding-operations)). As everywhere here, the notes in git rule and the issues mirror them: the seed templates' Claim and Resolve commands run only after the note's commit.

**Domain docs.** The glossary's default home is `GLOSSARY.md` at the repository root, or, in a multi-context repo, one `GLOSSARY.md` per context that a root `GLOSSARY-MAP.md` points at; a repository's own glossary stays where it is. The decision records' home is `docs/decisions/`, or `docs/adr/` (and `src/<context>/docs/adr/` for context-scoped decisions) in a repository that already keeps them there; the knowledge table above names whichever the repository uses. If any of these files don't exist, proceed silently, and let the **domain-modeling** skill create them lazily when terms or decisions actually get resolved. Their records are superseded, never deleted, as Records above says.

## Memory

| Tier | Home | Holds | Written by |
|---|---|---|---|
| long | `AGENTS.md`, its Lessons section | a lesson that holds beyond one generation, with the check that guards it | the close |
| mid | `.work/memory.md` | direction and open threads across generations | `note` |
| short | `## Where it stands` in `goal.md` | where this generation is | the lead, at every commit |

`memory.md` holds direction and open threads only. It never holds run logs, test numbers, code-change details or debug logs; the descriptive pages, the evidence file, the lineage file and git own those. It never holds a rule a page already states, or anything kept because it might be useful someday. Choose an entry's tier by what it is for, not by how long it will last: a lesson that guards a future mistake goes to the Lessons section, direction and open threads go to `memory.md`, and where this generation stands goes to `## Where it stands`. Write a lesson only when the next agent would repeat the mistake without it. A generation with no such lesson writes `none: <reason>` and adds nothing to memory for it.

At the close, prune `memory.md` and the Lessons section by deleting entries, never by trimming words to silence a size warning:

- Replace the direction in `memory.md` with the direction for the next generation, read against the vision's open goals.
- Move a thread in `## Where it stands` that outlives the generation to `memory.md`.
- Delete a `memory.md` thread that has no next step. Move its key decisions to the decision record and its lesson to the Lessons section first.
- Delete a lesson that no longer changes behaviour, or that a page already states, and a section that only describes a past transition.
- Move an entry whose purpose changed to the tier it now fits.

A `memory.md` longer than a screenful means finished threads stayed; prune it at the next close. Every ten generations, or when the agent-instructions file grows past a screenful of lessons, prune its Lessons the same way.

Session transcripts stay with the harness; `recall` reads them on demand. Nothing is loaded into every session except what the harness loads by itself (`AGENTS.md`).

## Starting without these homes

A repository without these homes gets them from an ordinary generation whose goal is that the homes exist. Its plan:

1. Read the repository's own conventions first: a templates README, `AGENTS.md`, `CONTRIBUTING.md`, and `docs/`. For each row of the knowledge table, write down the repository's actual home, or "missing".
2. Read the code, the log and the docs, then ask the owner in one message what they leave open, their knowledge sources first. Show with each question what you already found, so the owner corrects a draft instead of starting from nothing. In an empty repository, ask for the vision and its invariants.
3. Write the missing pages at their homes on the branch, from the answers, the sources and the code: the vision (problem, goal, non-goals, invariants, stakeholders), the summary with the parts, the resources, the domain and glossary, `AGENTS.md`, and the decision records. Write a part's design page only when a goal needs it. A question the owner left open stays open in the draft, never invented.
4. In a shared repository with no convention for a home, a new home needs the owner's yes. Without it, leave the page out and file a backlog note.

Each page written is one promise, checked by a test that its file exists and is not empty. That is a shape check, so the result shows the owner the parts, the vision and the invariants with your recommendation first, and you rewrite until the owner says yes.
