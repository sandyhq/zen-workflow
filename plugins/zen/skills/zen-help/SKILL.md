---
name: zen-help
description: Guides the owner through zen setup, /zen, and picking the skill, playbook, or principle for a task. Type /zen-help with a question.
---

# Zen help

Answer the owner's question about zen, hand them a request they can send, and link the file the answer came from. For a help question, don't start the work. The owner asked how, and a zen run spends real tokens, so let them send the request.

## Before you start

- A message that asks for work, such as "use zen to fix this bug", is not a help question. Read [`zen`](../zen/SKILL.md) and do the work under it.
- [The map](references/answers.md) maps questions to the installed skills, playbooks, and the Pi mapping that own the answers. Read the matching source before answering. Its instructions take precedence over this map and any upstream guide, which may differ from this port. The local links point into the installed plugin, so give the owner the file's public copy: `https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/` followed by its path relative to the plugin root.

## Inputs

- `Question`: the owner's message about zen, and the conversation before it.
- The model sheet (optional): when it is missing and it matters, step 1 asks about it once per chat.

## Procedure

Follow [procedure](references/procedure.md) step by step.

Gates:
- The need is still unclear: one multiple-choice question with the five sections.
- The model sheet is missing and it matters: now or later, at most once per chat.

## Output

Lead with the answer. Give at most one example request in a code block, adapted from [`references/recipes.md`](references/recipes.md) when one fits, then the link to that file. Keep it short unless the owner asked for the whole map.
