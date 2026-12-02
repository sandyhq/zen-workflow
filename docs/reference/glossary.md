---
title: "Glossary"
---

# Glossary

Every term zen uses, in the order the Learn path teaches them. The page in the last column is each term's home: it explains the term with an example. A Learn page uses only terms taught on that page or an earlier one. `docs.mjs check` reads this table to enforce that. The meanings of the terms zen's skills share (request, check, promise, owner, lead, worker, review) come from [zen's glossary](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/references/glossary.md), word for word.

| Term | Meaning | Taught in |
|---|---|---|
| skill | A folder with a `SKILL.md` that the agent loads when its description matches the request, or when you type its slash command. | [Learn 1](../learn/1-tasks-and-checks.md) |
| request | What the owner asked for in this session, in his words, plus what it needs to work and merge at the scope level he set. Not what the agent thinks would also help. | [Learn 1](../learn/1-tasks-and-checks.md) |
| check | A command that exits 0 or 1, named in a promise or a plan step. | [Learn 1](../learn/1-tasks-and-checks.md) |
| promise | One outcome the owner asked for and will judge: a story's Given/When/Then acceptance criterion in the goal's Stories section. It ends in its one check, or in `owner:` when only the owner can judge it. Not one per detail, and no receipt per outcome. | [Learn 2](../learn/2-promises-and-the-proposal.md) |
| owner | The person the work is for. He states the request, sets the scope level and assurance level, answers the proposal and the result, and merges. | [Learn 2](../learn/2-promises-and-the-proposal.md) |
| proposal | The one message, before any edit, that gives the goal, the promises with their checks, what stays out, and the plan, and ends with a question. | [Learn 2](../learn/2-promises-and-the-proposal.md) |
| yes | Your answer that accepts a proposal, a change of promises, or a result. | [Learn 2](../learn/2-promises-and-the-proposal.md) |
| receipt | Your yes, quoted in the goal file with the commit it answered. | [Learn 2](../learn/2-promises-and-the-proposal.md) |
| planned work | Work that leaves open a decision you would judge: the shape of an interface, a choice between designs, a promise only you can judge, or several steps that each need their own check. Planned work asks once. | [Learn 3](../learn/3-the-generation.md) |
| light path | Small planned work that fits one commit: a proposal and a result in the chat, without a goal file. | [Learn 3](../learn/3-the-generation.md) |
| generation | One goal on one branch, from your yes to the proposal until the merge. | [Learn 3](../learn/3-the-generation.md) |
| lead | The agent that starts workers, writes their briefs, merges the workers' branches into the generation branch and closes the generation. It merges into main only on the owner's yes to that merge. | [Learn 3](../learn/3-the-generation.md) |
| scope level | How much a task's diff may hold: `minimal`, `sensible` or `broad`. | [Learn 3](../learn/3-the-generation.md) |
| assurance level | How sure you want to be that a change is right, which sets how heavy its path is: `quick`, `standard` or `certain`. | [Learn 3](../learn/3-the-generation.md) |
| ideas not built | The list that ends a reply or result: what the levels left out, one line each, none of it in the diff. | [Learn 3](../learn/3-the-generation.md) |
| goal file | `.work/goal.md`: a generation's goal, promises, plan, receipts and current state, committed on its branch so any session resumes it. | [Learn 4](../learn/4-where-state-lives.md) |
| backlog note | `.work/backlog/<slug>.md`: one finding that was found and not done. It outlives the generation. | [Learn 4](../learn/4-where-state-lives.md) |
| memory | `.work/memory.md`: direction and open threads that span generations. | [Learn 4](../learn/4-where-state-lives.md) |
| evidence | `.work/evidence.md`: what the last run of every check printed. Git ignores it. | [Learn 4](../learn/4-where-state-lives.md) |
| lineage file | `lineage/<date>-<branch>.md`: the record of a closed generation. | [Learn 4](../learn/4-where-state-lives.md) |
| plan step | One line of the plan. It names its doer, its playbook, the files it changes and its check, and it is ticked once its check ran. | [Learn 5](../learn/5-the-plan-as-a-task-graph.md) |
| blocking edge | A step that must be ticked before another step can start. | [Learn 5](../learn/5-the-plan-as-a-task-graph.md) |
| frontier | The open steps whose blockers are all ticked. They can start now, in parallel. | [Learn 5](../learn/5-the-plan-as-a-task-graph.md) |
| AFK | Away from keyboard: a step an agent builds with no human involved. A worker builds it, or the lead when the step names the lead as its doer. | [Learn 5](../learn/5-the-plan-as-a-task-graph.md) |
| HITL | Human in the loop: a step only a person can do, such as a login. It stays open while the other steps go on. | [Learn 5](../learn/5-the-plan-as-a-task-graph.md) |
| worker | An agent a lead starts with a brief. Its first lines name worker.md and its two levels. | [Learn 6](../learn/6-delegates-and-reviews.md) |
| worktree | A second checkout of the same repository on its own branch, so parallel workers don't touch each other's files. | [Learn 6](../learn/6-delegates-and-reviews.md) |
| model family | The vendor line a model comes from, such as Claude or GPT. Review crosses families. | [Learn 6](../learn/6-delegates-and-reviews.md) |
| review | A reader of another model family reads the diff. It runs at assurance certain, or when goal.md's `Review:` line says yes. A missing `Review:` line means no review below certain. | [Learn 6](../learn/6-delegates-and-reviews.md) |
| cold trial | A fresh agent that read only the instructions answers questions against an answer key written before it started. | [Learn 6](../learn/6-delegates-and-reviews.md) |
| result | The message after the checks and the review that shows what you can now see, each promise with its evidence, and what is still open. | [Learn 7](../learn/7-result-and-close.md) |
| close | The last commit of a generation: lessons moved to their home, the lineage file written, and the goal file removed. | [Learn 7](../learn/7-result-and-close.md) |
| lesson | A rule learned in a generation, kept in `AGENTS.md` with the check that guards it. | [Learn 7](../learn/7-result-and-close.md) |
| /zen | The entry point that routes a request to a playbook or skill. | [Learn 8](../learn/8-the-layers.md) |
| playbook | The steps for one kind of work, such as Generation, Bug fix or Triage, in `zen/playbooks/`. | [Learn 8](../learn/8-the-layers.md) |
| principle | A short rule that skills and playbooks cite by path. The model never invokes a principle on its own. | [Learn 8](../learn/8-the-layers.md) |
| reference | A page a skill reads for detail: a template, a runtime mapping, a format. | [Learn 8](../learn/8-the-layers.md) |
| script | A tool a skill runs, such as `generation.mjs`, which reports a generation's state and runs its checks. | [Learn 8](../learn/8-the-layers.md) |
| phase | Where in a goal's life a skill applies: understand, design, build, verify, review, ship. | [Learn 9](../learn/9-the-map.md) |
| routing | How a request reaches a skill: its description, a slash command, or a playbook step that names it. | [Learn 9](../learn/9-the-map.md) |
