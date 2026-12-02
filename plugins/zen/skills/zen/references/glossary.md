# zen glossary

The words zen's skills use with one meaning each. The owner settled them on 2026-12-03 (Epic A step 14). A skill uses each term in this meaning and never a word under _Avoid_. Terms that hold inside one skill only, such as **seam** in architect and tdd or **frontier** in grill and wayfinding, stay in that skill.

## People

**Owner**:
The person the work is for. He states the **request**, sets the **scope level** and **assurance level**, answers the proposal and the result, and merges.
_Avoid_: operator, the person, the human, the user (for him)

**User**:
A person who uses the software being built. Never the **owner**.

**Lead**:
The agent that starts **workers**, writes their **briefs**, merges the workers' branches into the generation branch and closes the generation. It merges into main only on the **owner**'s yes to that merge.
_Avoid_: orchestrator (for an agent; the software factory's orchestrator is a service), parent (parent stays only for a chat's or a note's parent)

**Worker**:
An agent a **lead** starts with a **brief**. Its first lines name worker.md and its two levels.
_Avoid_: delegate (as a noun for the agent), child agent

## Requests and work

**Request**:
What the **owner** asked for in this session, in his words, plus what it needs to work and merge at the **scope level** he set. Not what the agent thinks would also help.
_Avoid_: the task (for the owner's words), the ask, the prompt (for the owner's words)

**Brief**:
The text a **lead** sends a **worker** to start it: worker.md line, the two levels, the goal, the task. Its levels bind the worker.
_Avoid_: kickoff, prompt (for this text)

**Change**:
The edits that carry out the **request**, as one unit. Its **diff** is its git diff against the base.
_Avoid_: patch (unless a patch file), tidy

**Required**:
Needed for the **request** to work or merge: a failing **check**, a broken caller. Not every step a playbook lists.

**Reversible**:
Undone by one command and seen by nobody outside the run. It lets the agent act without asking. It never widens what to build.

**Clean up**:
Remove what this run created: processes, scratch files, worktrees. Not style or refactor work.
_Avoid_: tidy, cleanup (as a different meaning)

## Scope

**From the start**:
Applies to the part the **request** touches: redesign that part as if the requirement had been there from the start. It never widens the request to tables, features or callers nobody uses today. Off below scope broad.

**The docs it makes false**:
Lines in this repository that state the old behaviour of what the **change** changed. Fix those lines only. Docs elsewhere (upstream, other repositories, nearby pages) go under ideas not built.

**The test that guards**:
One test in the repository's existing test setup that fails without the **change**. Not a new harness or suite.

## Checks and stops

**Check**:
A command that exits 0 or 1, named in a **promise** or a plan step.

**Verify**:
Run the **check** and read its output. Not a new check.
_Avoid_: prove (when it means more than this)

**Promise**:
One outcome the **owner** asked for and will judge: a story's Given/When/Then acceptance criterion in the goal's Stories section. It ends in its one **check**, or in `owner:` when only the owner can judge it. Not one per detail, and no receipt per outcome.

**Gate**:
A stop where the **owner** says yes before work goes on. Only the gates the owner set; an agent adds none. Not a **check**.

**Review**:
A reader of another model family reads the **diff**. It runs at assurance certain, or when goal.md's `Review:` line says yes. A missing `Review:` line means no review below certain.

**Recommendation**:
The one option the agent would pick, in one line, before the options. Not a written proposal.

**The full generation**:
Proposal, goal.md, `generation.mjs check`, review and, for instructions, a cold trial. Only at assurance certain or when the **owner** calls the work a generation.

## Words to avoid

Name the thing or the condition instead: relevant, related, nearby, adjacent, obvious, appropriate, reasonable, if needed, as needed. Work that is only related, nearby or adjacent goes under ideas not built.
