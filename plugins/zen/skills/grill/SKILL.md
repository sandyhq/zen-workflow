---
name: grill
description: "Interview the owner relentlessly, in rounds, until you share one understanding of a plan, decision, or idea; each round asks every question whose prerequisites are settled, each with your recommended answer. Use when the owner wants to stress-test their thinking, for /grill with a mode word (/grill me, /grill docs) or 'grill me', and for Matt's names grilling, grill-me, batch-grill-me and grill-with-docs, and in Generation step 2 (Frame) before the one proposal."
---

# Grill

Interview the owner relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the owner's answers before the next round.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each round the owner answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the owner's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it, as zen's [Subagents](../zen/references/subagents.md) section says (on Pi, a background `agent` call); don't ask the owner for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The _decisions_ are the owner's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the owner confirms you have reached a shared understanding. In a generation, that confirmation is the owner's yes to the one proposal, as the next section says.

Questions for someone other than the owner: suggest the owner run [to-questionnaire](../to-questionnaire/SKILL.md) (`/to-questionnaire`, on Pi `/skill:to-questionnaire`); it is opt-in, so don't invoke it yourself.

## In a generation: Frame, before the one proposal

Planned work, as zen's [Autonomy](../zen/references/autonomy.md) section defines it, asks the owner once, in the proposal. Grilling is the one exception, and it has a fixed place: [Generation](../zen/playbooks/generation.md) step 2, Frame, after you branch and before step 3 sends the proposal.

- **Facts first.** Generation step 1 already read `.work/memory.md`, the notes in `.work/backlog/` and the newest file in `lineage/`. Read the code, the log and the docs too, and put on the frontier only what they leave open.
- **One message per round.** Send the round and end your turn; the owner's answers start the next one. Ask nothing the owner already answered.
- **Answers feed `.work/goal.md`.** As a branch settles, write it where the [goal template](../zen/references/goal-template.md) puts it: an outcome the owner would judge becomes a story's Given/When/Then criterion under `## Stories` with its check, scope ruled out goes under `## Not doing`, and a choice between real alternatives goes into the plan with its reason. The words for the thing go to the glossary and the hard decisions to decision records, through the grill-with-docs mode below. An answer that lives only in the conversation is lost at the next cut.
- **Nothing waits on the owner mid-build.** A question the build would otherwise raise (a test seam, the shape of an interface, a numeric default) belongs on the frontier now. What the frontier did not settle is settled in the proposal.
- **The proposal closes the session.** When the frontier is empty, `goal.md` holds every answer. Send the one proposal (step 3). It restates the shared understanding as promises, and the owner's yes to it is the confirmation the session waits for. The yes sends you to step 4; until then, act on nothing you agreed.

A request that already settles every decision has an empty frontier: there is nothing to grill, so go straight to the proposal.

## Modes

The word the owner types after `/grill` picks the mode; Matt's names in the last column are aliases that pick the same mode. Every mode runs the interview above, in rounds. Read [the guide](references/guide.md) to pick one, and for what to do when a session goes wrong.

| Mode | Typed as | Writes | For | Matt's name |
| --- | --- | --- | --- | --- |
| grilling | `/grill`, or nothing: the model reaches for it | nothing of its own | a skill or a playbook step that needs an interview | `/grilling` |
| grill-me | `/grill me` | nothing | a loose idea, anywhere, about anything | `/grill-me` |
| batch-grill-me | `/grill` | nothing | the old name of round-based grilling, now the default | `/batch-grill-me` |
| grill-with-docs | `/grill docs` | the glossary and decision records, through **domain-modeling** | a change in a repo, settled in one session | `/grill-with-docs` |

On Pi, `/skill:grill` forces this skill; say the mode's name in the same message. On Claude Code, type `/zen:grill` and the mode word. zen installs no command under Matt's names; an owner who types one means that mode.

**grilling** is the primitive: the single source of truth for the interview technique, so every skill and playbook that needs an interview reads this file instead of inventing one. [Wayfinding](../zen/playbooks/wayfinding.md) runs it to resolve decision notes, [Triage](../zen/playbooks/triage.md) to grill a vague report into a workable one, and [Refactoring](../zen/playbooks/refactoring.md) to walk the tree once a candidate to deepen is picked.

**grill-me** is stateless. Matt's grill-me called the Skill tool with "grilling"; here it is this file, with nothing else to load. It writes no files and leaves no workspace behind; the only result is a clearer version of the idea. It needs no repo, and the subject doesn't have to be code. Start it in a fresh conversation, not on top of a plan an agent already wrote.

**batch-grill-me** shipped briefly as a separate skill that asked every frontier question at once, round by round. That is how every mode asks now, so `/batch-grill-me` runs grill-me.

**grill-with-docs** is stateful. Where Matt's grill-with-docs called the Skill tool twice, for "grilling" and "domain-modeling", read [domain-modeling](../domain-modeling/SKILL.md) by path at the start, alongside this file (on Pi, `read` the file), and run both: this file supplies the interview, domain-modeling the writing. When a term resolves, write it to the glossary at once, not in a batch at the end. When a decision passes the three gates (hard to reverse, surprising without context, a real trade-off), draft it as a decision record. Decision records are prescriptive pages, so a draft reaches the owner as a diff in the proposal and lands with the yes; an earlier record is superseded, never deleted ([Layout](../zen/references/layout.md)). Questions the codebase can answer get answered by reading the codebase. Before the session ends, check that you loaded both files: a session that asks everything at once, with no recommendations, improvised its interview, and one with a good interview and an unchanged glossary skipped domain-modeling.

**One question at a time.** When the owner's instructions file (`AGENTS.md`, or `CLAUDE.md` on Claude Code) says so, ask one question per message, still in frontier order:

```
When grilling, ask one question at a time.
```

## Ungrillable questions

"One long form or three pages?" and "how should this interaction feel?" can't be settled by talking. When the frontier holds one, stop grilling that branch, build the throwaway version per the [Prototype](../zen/playbooks/prototype.md) playbook, and come back with something to react to. Keep asking the rest of the frontier meanwhile.

## No cap, no async

There is no cap on questions: the owner ends a long session by telling you to wrap up, or by accepting the plan as it stands. When a session runs very long, the scope was usually too big; offer to break the work up and grill the pieces. There is no async mode either: a grilling session that nobody answers has produced the agent's opinion rather than the owner's.
