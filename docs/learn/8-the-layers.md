---
title: "8. The layers"
introduces: [/zen, playbook, principle, reference, script]
uses: [request, check, promise, owner, proposal, yes, receipt, generation, lead, goal file, backlog note, memory, evidence, lineage file, plan step, review, model family, planned work, light path, result, close, lesson, skill]
---

# 8. The layers

zen is 83 [skills](./1-tasks-and-checks.md) and 26 playbooks, stacked in layers. You type one command at the top; each layer reads the one below when it needs it.

```mermaid
flowchart TD
  you["you: /zen add --json to tally"] --> zen["/zen<br/>planned work? yes"]
  zen --> pb["playbook: Generation<br/>steps 1 to 8 into the todo list"]
  pb --> sk["skills: grill in Frame,<br/>thermos in Review, note for findings"]
  sk --> pr["principles: Prove It Works<br/>(break each check once)"]
  pr --> rs["references: goal-template.md, layout.md<br/>scripts: generation.mjs status, check, fence, lineage"]
```

## /zen

**/zen** is the entry point that routes a request to a playbook or a skill. It opens with your goal restated and an outline of the route, then names the smallest change that meets it. For [planned work](./3-the-generation.md) it runs the Generation playbook; for anything else it picks the playbook that fits, such as Bug fix, and says so. A request no playbook fits goes to [`figure-it-out`](../reference/skills/figure-it-out.md).

On Claude Code: type `/zen:zen` with the request.

On Pi: type `/skill:zen` with the request.

## Playbooks

A **playbook** is the steps for one kind of work, such as Generation, Bug fix or Triage, in `zen/playbooks/`. `/zen` copies the steps into the todo list; a step it skips stays there with `skip: <reason>`. Playbooks have no slash command of their own. You name one by describing the work:

| You say | Playbook |
|---|---|
| "`well-known` counts as two words, fix it" | Bug fix |
| "babysit this pr" | Babysit |
| "pause safely" | Pause safely |
| "triage these issues" | Triage |

A repository can add its own under `.agents/playbooks/`, each extending a bundled one. The full list is in [Playbooks](../reference/playbooks.md).

## Principles

A **principle** is a short rule that skills and playbooks cite by path. The model never invokes a principle on its own: each `principle-*` skill sets `disable-model-invocation: true`. 25 of the 83 skills are principles, such as Prove It Works, Fix Root Causes and One Home per Fact.

On Claude Code: the setting only stops the model from loading a principle on its own. The slash menu still lists each one as `/zen:principle-…`, and `/zen` reads them by path.

On Pi: principles are left out of the skill list the model sees, and `/zen` reads them by path.

You steer with their names: "apply prove it works, show me the real output." zen names each principle that shaped a decision in its reply.

## References and scripts

A **reference** is a page a skill reads for detail: a template, a format, a mapping. The [goal file](./4-where-state-lives.md) is copied from `zen/references/goal-template.md`; `zen/references/layout.md` says where every file lives and who writes it.

A **script** is a tool a skill runs. `generation.mjs` reports a generation's state (`status`), reruns its checks on a clean checkout (`check`) and writes the lineage file (`lineage`). It computes and reports, and never refuses a step: the playbook's steps are the rules.

## The same request, another path

`/zen tally counts well-known as two words, fix it` leaves no decision open, so `/zen` sends it down a shorter stack: the Bug fix playbook, [`tdd`](../reference/skills/tdd.md) for the failing test first, the Fix Root Causes principle, and no proposal.

## Try it

```text
/zen fix: tally counts well-known as two words. Name the playbook you picked and each principle you applied.
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:zen` in place of `/zen`.

Check the reply against the stack above: one playbook, its steps in the todo list, and the principles named with the choice each one changed.
