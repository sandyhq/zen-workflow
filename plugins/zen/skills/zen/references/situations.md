# Situations

A situation is a kind of moment in the owner's work that calls for one process: a bug report, a status report that is due, a stack ready to land. The router matches each request to one situation. That situation's card then sets the steps, the default scope and assurance, and the principles and heuristics to load at each step. This page lists the situations only. The cards are not built yet.

## Mapping a request

1. Restate the request in one line.
2. Find the row whose "Use when" matches it. Match on what the owner wants to have at the end, not on the words used: "fix the login" with no failure in sight is a Feature or a question, not a Bug fix.
3. When a request spans rows, the first one is the situation; the next ones follow it. A Bug fix ends in Open a PR. A Feature that leaves a decision to the owner runs as Planned work.
4. **Unsure: say so and ask.** Name the two rows you hesitate between and say which one you recommend. Don't pick the heavier process to be safe. A factory for a small request is the failure this page exists to prevent.

The owner can always name another situation, scope or assurance. His choice wins.

## Columns

- **Family**: what the situation produces. Build: a change to code or instructions. Find out: an explanation or a diagnosis. Decide: a choice and its reason. Plan: work cut into pieces and put in order. Run: a live system or machine kept healthy. Ship: finished changes merged. Communicate: a message, a report or a document for people. Improve: a better way of working. Check a claim: a verdict on something someone states. Hand over: work passed between sessions.
  - Ship is split from Build because it starts once the change is written and has its own risks (CI, review, merge order). It is split from Run because it moves code toward production and does not operate it.
  - Hand over is its own family because it carries no work of its own: it moves state between sessions or agents, before or after any other situation.
- **Source**: where the process comes from. Playbook: a zen playbook in [playbooks/](../playbooks/). Skill: a zen skill. Card and how-to: the owner's research notes on tech-lead and project-manager work, which are not in this repo yet. **gap** means no playbook, skill, card or how-to covers the situation; the words after it name the method the card would start from.
- **Scope, Assurance**: the defaults, as [scope.md](scope.md) defines them. **–** for scope: the situation changes no file, only answers in the chat. For such a row, assurance says how hard its claims get checked: quick is one pass over what is at hand, standard checks each claim against its source or a run, certain adds a review by another model family.
- **Audience**: software, lead/PM (tech-lead and project-manager work), or both.

## The list

| Situation | Use when … | Family | Source | Scope | Assurance | Audience |
|---|---|---|---|---|---|---|
| Feature | Use when the owner asks for new behaviour in code or a tool. | Build | playbook Feature | minimal | standard | software |
| Bug fix | Use when something behaves wrong and there is a failure to show: a report, a failing test, a repro. | Build | playbook Bug fix; skill tdd | minimal | standard | software |
| Refactoring | Use when the structure must change and the behaviour must not. | Build | playbook Refactoring | sensible | standard | software |
| Perf issue | Use when something is too slow or uses too much once, and it must be fixed against a measurement. | Build | playbook Perf issue; skill benchmark-checklist | minimal | standard | software |
| Prototype | Use when a design fork could be settled by running throwaway code instead of asking. | Build | playbook Prototype | minimal | quick | software |
| Large migration | Use when one change must reach many modules or callers (a framework swap, an API removal), or no narrower row fits work that large. | Build | skill figure-it-out | broad | certain | software |
| Visual parity migration | Use when a UI moves to new code and must look the same, pixel for pixel. | Build | playbook Visual parity | sensible | standard | software |
| Write or change a skill | Use when the owner asks for a new or changed skill, playbook or other agent instructions. | Build | playbook Authoring a skill | minimal | standard | software |
| Planned work | Use when a change leaves open a decision the owner would judge (a public interface, a choice between designs, several separately checked steps), or the owner calls it a generation or picks certain. | Build | playbook Generation | minimal | standard | software |
| Unattended run | Use when the owner sets an end state and wants it driven there without him, including a recurring routine to automate (a morning inbox, a weekly review). | Build | playbook Autonomous run; skill show-me-your-work | minimal | standard | both |
| Question about how or why | Use when the owner asks how something works, why it is so, or where something should live, inside the repo or outside it (an API, a spec, a version). | Find out | playbook Investigation; skills how, why | – | standard | software |
| Diagnose from evidence | Use when a process spins, leaks or glitches and the cause must be shown from a live capture or from an existing trace, heap snapshot or spindump. | Find out | playbooks Runtime forensics, Trace forensics | – | standard | software |
| Not sure it will work | Use when a plan rests on something nobody has tried here: a load, a library, a setup. | Find out | card You are not sure it will work | minimal | quick | both |
| Architecture decision open | Use when two or more technical solutions are on the table, or one is proposed as if it were the only one. | Decide | card An architecture decision is open; skills architect, interrogate | minimal | standard | both |
| Asked why not X | Use when someone asks "why not X?" about a choice already made or proposed. | Decide | card Someone asks why not X; skill why | – | standard | both |
| A call with an expert | Use when a call with a vendor, an outside expert or another team that knows more is coming. | Decide | card A call with an expert or vendor | minimal | quick | lead/PM |
| Answers are in someone else's head | Use when a decision needs facts only one other person has (a client, an expert, another team). | Decide | skill to-questionnaire | minimal | standard | both |
| Stress-test my thinking | Use when the owner wants a plan, decision or idea challenged until both share one understanding. | Decide | skill grill | – | standard | both |
| Settle terms or record a decision | Use when terms are fuzzy or disputed, or a settled decision needs its record. | Decide | skill domain-modeling | minimal | standard | software |
| Someone above must decide | Use when the owner needs a decision from his boss, a steering group or a customer. | Decide | **gap**: the ask at the end of how-to Building a presentation; sharing a draft before presenting it | minimal | standard | lead/PM |
| Frame a fuzzy request | Use when the owner asks to sharpen, reframe or restate a task before any work starts. | Plan | skills sharpen, reframe, in-your-own-words | – | quick | both |
| Big unclear idea | Use when an idea is too big for one session and the way to it is not visible yet. | Plan | playbook Wayfinding | minimal | standard | both |
| Multi-phase plan | Use when the owner wants a plan of several phases or PRs, and the plan is the deliverable. | Plan | playbook Multi-phase plan | minimal | standard | software |
| A report or finding arrives | Use when an issue, bug report or outside PR comes in, or work turns up a problem beside the goal. | Plan | playbook Triage; skill note | minimal | quick | software |
| Nobody knows what an epic covers | Use when an epic or milestone exists only as a title and people argue what belongs to it. | Plan | card Nobody knows what an epic covers | minimal | standard | lead/PM |
| Asked when we deliver | Use when someone asks "when is it done?" or a roadmap is due. | Plan | card Someone asks when we can deliver; how-to When will it be done | minimal | standard | lead/PM |
| Requirements arrive as notes | Use when wishes arrive as a list from a meeting, without who needs them or why. | Plan | card Requirements arrive as meeting notes | minimal | standard | lead/PM |
| Everything is urgent | Use when more items are urgent than there are days, or two people want different things first. | Plan | card Everything is urgent | – | quick | lead/PM |
| A requirement changes midway | Use when a new wish arrives in the middle of a milestone. | Plan | card A requirement changes midway | minimal | quick | lead/PM |
| Something breaks | Use when staging, production or a demo environment fails. | Run | card Something breaks; **gap** for the steps: incident response, troubleshooting | minimal | standard | both |
| Release or rollout | Use when code must reach production, or the way it gets there is designed or reviewed. | Run | **gap**: release pipeline, staged rollout | minimal | standard | software |
| Alerts and reliability targets | Use when a service needs its first reliability targets, an error budget or an alert rule. | Run | **gap**: SLO definition, SLO control loop | minimal | standard | software |
| A service goes into operation | Use when a team takes over running a service, or a failover, backup or recovery plan is about to be relied on. | Run | **gap**: production readiness review, recovery drill | minimal | standard | software |
| Steps only a human can do | Use when provisioning, credentials, a third-party dashboard or a cutover needs a person to act. | Run | skill wizard | minimal | standard | software |
| Disk full of worktrees | Use when worktrees, simulators or caches must be cleaned up to free space. | Run | playbook Worktree cleanup | minimal | standard | software |
| Open a PR | Use when a change is ready to go out for review, or a PR must be made easy to review. | Ship | playbook Opening a PR; skill make-pr-easy-to-review | minimal | standard | software |
| A PR must get green | Use when an open PR has failing checks or review comments, or its status is asked. | Ship | playbook Babysit; skills fix-ci, get-pr-comments | minimal | standard | software |
| Land a verified stack | Use when a stack of PRs is green and the owner has given landing authority. | Ship | playbook Shipping | minimal | standard | software |
| A queue to build into PRs | Use when the owner hands over a queue of items to build into PRs and carry to merge-ready, with or without the merge. | Ship | playbooks Autopilot-full, Autopilot-stack | minimal | certain | software |
| Two lines of work collide | Use when a merge or rebase stops on conflicts, or two branches changed the same base in parallel. | Ship | playbook Merge generations; skill fix-merge-conflicts | minimal | standard | software |
| A status report is due | Use when a weekly status, a quarterly review or a steering meeting needs a report. | Communicate | card A status report is due; how-to Writing a status report | minimal | standard | lead/PM |
| A demo is coming | Use when work is to be shown to stakeholders: a staging demo, a mock UI, a sprint review. | Communicate | card A demo is coming; how-to Showing working software | minimal | standard | lead/PM |
| A presentation | Use when a talk or a slide deck must lead to one decision or action. | Communicate | how-to Building a presentation | minimal | standard | lead/PM |
| Summarize my work | Use when the owner asks what he got done over a period. | Communicate | skill what-did-i-get-done | – | standard | both |
| The owner lost the thread | Use when the owner asks to be caught up on this chat, or to have the last message said plainly. | Communicate | skills ketchup, ketchup-video, bro | – | quick | both |
| Explain or teach | Use when the owner wants to really understand a change, a subsystem or a topic, once or as a course. | Communicate | skill teach | – | standard | both |
| Write a document | Use when docs, a readme, an RFC, a PR description or an article must be written or reviewed. | Communicate | skills technical-writing, unslop | minimal | standard | both |
| Capture project knowledge | Use when project knowledge goes into a knowledge bundle, or a bundle must be rebuilt, checked or drawn. | Communicate | skills okf, okf-backfill, okf-validate, okf-visualize | minimal | standard | software |
| The end of the week | Use when the week ends: tickets to update, what worked to note. | Improve | card The end of the week | minimal | quick | lead/PM |
| Retro on a session | Use when the owner asks for a retro or to reflect on a session, so lessons change a skill. | Improve | skill reflect | minimal | standard | software |
| Agents repeat a mistake | Use when the owner corrects the same mistake again, so it should become impossible. | Improve | skill correct | minimal | standard | software |
| Capture my working style | Use when the owner wants agents to follow how he works, in a personal skill. | Improve | skill automate-me | minimal | standard | both |
| A teammate is stuck | Use when someone has made no progress for a day, or asks for the answer. | Improve | card A teammate is stuck | – | quick | lead/PM |
| Improve one metric | Use when one measurable thing must improve step by step toward a target. | Improve | playbook Hillclimb | minimal | standard | software |
| No scripted way to prove it | Use when a project has no way for an agent to drive the app as a user does, or that way has drifted from the features. | Improve | skills create-verification-skill, maintain-verification-skill | minimal | standard | software |
| After an incident | Use when an incident is over and its causes and lessons must be written down without blame. | Improve | **gap**: blameless postmortem | minimal | standard | both |
| Review a change | Use when a branch, PR or diff must be reviewed or challenged, or the owner asks what it could break. | Check a claim | skills thermos, thermo-nuclear-review, thermo-nuclear-code-quality-review, interrogate, blast-radius | – | standard | software |
| A number was measured | Use when a benchmark ran, or a speedup or regression is about to be reported. | Check a claim | skill benchmark-checklist | – | standard | software |
| Compare variants blind | Use when a prompt, skill or model variant must be judged against another without the candidates knowing. | Check a claim | playbook Eval; skill arena | minimal | certain | software |
| Prove it formally | Use when a race, retry, state machine or parser needs proof beyond tests, or a model must be brought back in line with changed code. | Check a claim | skills create-formal-verification-skill, maintain-formal-verification-skill, statechart | minimal | certain | software |
| A result someone reports | Use when an agent, a teammate or a vendor reports a result the owner would act on. | Check a claim | **gap**: principle prove-it-works, step 4 of playbook Session pickup | – | standard | both |
| Pick up where work stopped | Use when work resumes after another session, agent or person left it, or the owner asks where he left off. | Hand over | playbook Session pickup; skill recall | – | standard | software |
| Pause safely | Use when the owner says to stop and the work must be resumable by a cold agent. | Hand over | playbook Pause safely; skill note | minimal | quick | software |

## Skills that are not situations

These are tools a card loads at one of its steps; no request routes to them on its own: architect, arena, swarm, tdd, deslop, no-comments, unslop, typescript-best-practices, show-me-your-work, scaffold-exercises, zen, zen-help, zen-setup, and the principle skills.
