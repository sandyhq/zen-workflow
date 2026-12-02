---
title: "9. The map"
introduces: [phase, routing]
uses: [request, check, promise, owner, proposal, yes, receipt, generation, lead, goal file, backlog note, memory, evidence, lineage file, plan step, review, model family, planned work, light path, result, close, lesson, skill, /zen, playbook, principle]
---

# 9. The map

You now know the parts. This page is how to find the right one for a job.

## Phases

A **phase** is where in a goal's life a skill applies: understand, design, build, verify, review, ship. Most jobs sit in one phase, and a few skills cover each:

| Phase | You want to | Skill |
|---|---|---|
| understand | know how code works now | [`how`](../reference/skills/how.md) |
| understand | know why it is shaped this way | [`why`](../reference/skills/why.md) |
| design | be interviewed until the idea is sharp | [`grill`](../reference/skills/grill.md) |
| design | settle types and module shape first | [`architect`](../reference/skills/architect.md) |
| build | fix a bug test-first | [`tdd`](../reference/skills/tdd.md) |
| build | do a step only a person can do | [`wizard`](../reference/skills/wizard.md) |
| verify | know what a small diff could break | [`blast-radius`](../reference/skills/blast-radius.md) |
| verify | vet a number you measured | [`benchmark-checklist`](../reference/skills/benchmark-checklist.md) |
| review | a two-axis review of a branch | [`thermos`](../reference/skills/thermos.md) |
| review | models that try to break the change | [`interrogate`](../reference/skills/interrogate.md) |
| ship | prepare a pull request for review | [`make-pr-easy-to-review`](../reference/skills/make-pr-easy-to-review.md) |
| ship | fix failing checks on a pull request | [`fix-ci`](../reference/skills/fix-ci.md) |

The full grid of every skill by phase and job is in [Choose the right skill](../guides/choose-the-right-skill.md), and each skill has a page under [Skills](../reference/skills/index.md).

## Routing

**Routing** is how a request reaches a skill. There are three ways:

```mermaid
flowchart LR
  req([your request]) --> desc["its description matches<br/>the agent loads it"]
  req --> slash["you type its command<br/>/how, /thermos"]
  req --> zen["/zen picks a playbook"] --> step["a playbook step<br/>names the skill"]
  desc --> skill[skill]
  slash --> skill
  step --> skill
```

The default is `/zen`: its playbooks run most skills when a step needs them, in the right order. Type a skill yourself when you want more or less of something than the playbook gives, such as a review of a branch you built by hand. Principles are never routed to; zen reads them by path.

## Close calls

| These two | The line between them |
|---|---|
| `how` and `why` | `how` explains what the code does now; `why` explains the decisions and trade-offs behind it. |
| `arena` and `swarm` | `arena` gives several agents the same brief and merges the best; `swarm` splits work into slices and returns one report. |
| `interrogate` and `blast-radius` | `interrogate` attacks the diff; `blast-radius` looks for breakage outside it. |

When you can't place a job, ask [`zen-help`](../reference/skills/zen-help.md). It answers with the skill or playbook, one request to send, and the file the answer came from. It does not start the work.

## Try it

```text
/zen-help which skill do I use to check what my tally change could break outside the diff?
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:zen-help` in place of `/zen-help`.

Then ask it about a job from your own repository, and compare its answer with the table above.
