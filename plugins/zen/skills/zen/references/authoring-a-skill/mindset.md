# Mindset skills

From forge-skills' `write-skills` (d048d69). [Authoring a skill](../../playbooks/authoring-a-skill.md) points here when the request is a principle or a lens; the writing follows [writing for agents](writing-for-agents.md).

An **action skill** changes something (a file, a ticket, a system) and ends on an artifact. A **mindset skill** changes how the agent decides while it does other work, and ends on nothing. Keep them apart: a belief with steps becomes a procedure nobody runs, and an action skill full of beliefs bloats every run.

## Two grains

| | Principle | Lens |
|---|---|---|
| Name | `principle-<the rule, imperative>` | `lens-<viewpoint>` |
| Holds | one rule | a viewpoint (a school like Lean, a discipline like SRE, a role) that bundles principles |
| Answers | what to do at this decision | what to look for in this work, and which principles apply |
| Size | 15 to 40 lines | 20 to 60 lines |

A lens links to its principles and never restates them. A principle never lists its lenses: the lens owns the membership, so it lives in one place. One principle can sit in several lenses.

Both are user-invoked (`disable-model-invocation: true`) and have no procedure. The contract shape of an action skill ([the skill checklist](skill-checklist.md)) does not apply to them: they use the two templates below. Agents reach them through an index in a router skill or the project's agent instructions. The index has one line per lens, plus one per principle that no lens links yet; each line names the decision point and the rule in a few words.

## Principle

```markdown
---
name: principle-<rule>
description: "Apply when <decision point>. <The rule in one clause>."
disable-model-invocation: true
---

# <Rule as a title>

<The rule: one imperative paragraph.>

**Why:** the cost it avoids, in one or two sentences.

<The move: what to reach for, as a short list.>

<Where it stops: the case where boring or the opposite is right.>

**The sign you skipped it:** the smell in code, plan or reply.

**The test:** one question answered yes or no before moving on.
```

"Apply when" plus the decision point is the trigger the index repeats. Leave out a part that carries nothing for this rule; never leave out the rule or the test.

## Lens

```markdown
---
name: lens-<viewpoint>
description: "Apply when <work where this viewpoint matters>. <Its core question>."
disable-model-invocation: true
---

# <Viewpoint>

**Core question:** the one question this viewpoint asks of any work.

**Notices:** the signals in the work this viewpoint sees and others miss.

## Principles

- [principle-<rule>](../principle-<rule>/SKILL.md): where inside this viewpoint it bites.

**Blind spot:** what this viewpoint overdoes or ignores, and the lens that catches it.

**Pulls against:** `lens-y` on <topic>: the decision where they disagree and what in the situation tips it. Name the tension; no fixed winner.
```

A project-local lens may add **Here:** with the decisions in this project where it bites.

## Writing one

1. **Classify.** Changes things: action skill. Changes decisions: mindset. A request that mixes both splits: the belief becomes a principle, the steps an action skill that names the principle.
2. **Grain.** One rule: principle. A named school, discipline or role: lens.
3. **Map before writing.** List the principles and lenses that already exist. Per rule of the school: an existing principle that says the same is linked, a close one is sharpened, a new one is written only for what is missing. A lens made only of new principles means you did not look.
4. **Place.** Every new principle goes into at least one lens, or into the index while no lens fits. A lens links at least two principles, existing or new; with only one, index the principle and wait for a second.
5. **Index.** Add the line to the router skill or the agent instructions. A change to `AGENTS.md` needs the owner's yes first ([prescriptive pages](../layout.md#a-projects-knowledge-prescriptive-and-descriptive)).
