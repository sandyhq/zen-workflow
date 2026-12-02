# Skill checklist

The structure, template, description rules and review checklist for a new skill, from Matt Pocock's `write-a-skill`, which he removed in favour of `writing-for-agents`. [Authoring a skill](../../playbooks/authoring-a-skill.md) points here; the writing itself follows [writing for agents](writing-for-agents.md). Where this page and that reference disagree, the reference wins. The SKILL.md length and the contract shape are the owner's rules (2026-12-03), from forge-skills' `write-skills`.

## Skill Structure

```
skill-name/
├── SKILL.md           # The contract (required)
├── references/
│   └── procedure.md   # The steps
└── scripts/           # Utility scripts (if needed)
    └── helper.js
```

## SKILL.md Template

Every action skill uses the contract shape: `SKILL.md` says what goes in, what comes out and where the owner decides; `references/procedure.md` holds the steps. The agent reads the contract in one pass and opens the steps only when it starts working, so later steps cannot crowd the current one. A principle or a lens has its own shape ([mindset](mindset.md)). A skill whose whole job fits in a few sentences (the capability to use and the skill to follow) stays a title, a paragraph and at most a short `## Rules` list, with no procedure file.

```md
---
name: skill-name
description: Brief description of capability. Use when [specific triggers].
---

# Skill Name

One short paragraph: the job, and the artifact that ends it.

## Before you start

- What to read first (a base skill, a harness mapping) and the conduct that applies in every turn.
- What to do when a required tool is missing: stop, or run a named fallback and mark the result.

## Inputs

- `Name`: what it is.
- `Name` (optional): what it is, and what happens when it is missing.

## Procedure

Follow [procedure](<references/procedure.md>) step by step.

Gates:
- Each point where the owner decides, with its options in a few words.

## Output

The artifact or artifacts, where they go, and the done-condition.
```

Inputs carry stable names, so callers and procedures refer to the same thing. A skill without owner decisions says `Gates: none`, and why in a clause.

## references/procedure.md Template

```md
# Skill title: procedure

Read <base or references> first.

## Execution constraints

1. **Leading word.** One rule that holds across every step.

## Step 1: <action>

What to do, ending on a checkable completion criterion. A gate is written as its question with the options.

## Step 2: <action>

...

## Template

The artifact's skeleton, when the skill writes one.
```

Further references sit next to it and are linked from the step that needs them.

## Description Requirements

The description is **the only thing your agent sees** when deciding which skill to load. It's surfaced in the system prompt alongside all other installed skills. Your agent reads these descriptions and picks the skill that matches the owner's request.

**Goal**: Give your agent just enough info to know:

1. What capability this skill provides
2. When/why to trigger it (specific keywords, contexts, file types)

**Format**:

- Max 1024 chars
- Write in third person
- First sentence: what it does
- Second sentence: "Use when [specific triggers]"

**Good example**:

```
Extract text and tables from PDF files, fill forms, merge documents. Use when working with PDF files or when user mentions PDFs, forms, or document extraction.
```

**Bad example**:

```
Helps with documents.
```

The bad example gives your agent no way to distinguish this from other document skills.

## When to Add Scripts

Add utility scripts when:

- Operation is deterministic (validation, formatting)
- Same code would be generated repeatedly
- Errors need explicit handling

Scripts save tokens and improve reliability vs generated code.

## When to Split Files

Split into separate files when:

- SKILL.md exceeds 60 lines
- Content has distinct domains (finance vs sales schemas)
- Advanced features are rarely needed

## Review Checklist

After drafting, verify:

- [ ] Description includes triggers ("Use when...")
- [ ] SKILL.md at most 60 lines, in the contract shape (Before you start, Inputs, Procedure, Output), its steps in `references/procedure.md`
- [ ] No time-sensitive info
- [ ] Consistent terminology
- [ ] Concrete examples included
- [ ] References one level deep
- [ ] No README, changelog or other file the skill doesn't say when to read
- [ ] No stale history, placeholders or setup notes
