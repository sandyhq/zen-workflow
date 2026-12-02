---
name: note
description: File a finding outside the current goal as one backlog note, and write where the work stands at a session's end. Use for /note, when work turns up a problem, decision, or lesson beside the goal, or before a session ends mid-generation.
---

# Note

You own the record of what you found beside the goal. File it so a later session finds it, and keep the goal its own size. [Layout](../zen/references/layout.md) names the files.

1. Sort the finding. When it blocks the goal, stop filing and change the plan; a changed scope needs the owner's yes ([Generation playbook](../zen/playbooks/generation.md), step 3). When it bears on a decision the owner is making now, tell them, then file it. Otherwise file it.
2. File it. Before you write, search `.work/backlog/` for the same finding. When it exists, sharpen that note instead of writing a second one. Otherwise write one file per finding, `.work/backlog/<slug>.md`:

   ```markdown
   # <the finding, one line>

   Kind: design | domain | decision | lesson | task · Found: <YYYY-MM-DD>, <the generation's branch, or where>
   Type: epic | story | task

   <what you saw, where, and why it matters; mark what you read and what you inferred>
   ```

   The `Type:` line is optional: the level the work would take in the [hierarchy](../zen/references/layout.md#work-hierarchy) once planned. A note for a problem you cannot fix now carries its reproduction, its root cause when known, and a fix direction. The kind says where the note lands when a generation takes it: design and domain in their descriptive pages, a decision in the decision record, a lesson in the repository's agent-instructions file with its check, a task with the owner. Outside a generation a lesson goes straight to its home with the commit, and the other kinds go to the backlog.
3. At a session's end inside a generation, replace `## Where it stands` in `.work/goal.md`: the step you are on, the next action, open questions, and what you checked versus assumed. Update `.work/memory.md` with direction and open threads that span generations, and remove what is done. A worker writes neither; its findings go in its last reply.
4. Commit the notes with the branch. The next session reads only committed files.

**Reply:** each note's path and kind, and whether `## Where it stands` and `memory.md` changed.
