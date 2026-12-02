---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation. Also for \"zoom out\": a map of the modules and callers around an area the owner doesn't know."
---

# How

Explore the codebase to answer "how does X work?" questions.

If the scope is ambiguous, state your interpretation and explore. The owner can redirect.

## 1. Explain

Spawn one `Agent` subagent with `subagent_type: "general-purpose"` and `readonly: true` that explores and explains in one pass. Give it the owner's question and this brief:

> You are writing an architectural explanation for a senior engineer. Explore the codebase and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently. You have read-only access to the codebase.

## 2. Present

Present the subagent's output. Light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.

## Zoom out

Use this when the owner does not know an area of code and asks to zoom out (`/zoom-out`). It is the same one-subagent pass as step 1, with the owner's words as the brief:

> I don't know this area of code well. Go up a layer of abstraction. Give me a map of all the modules and callers in this area, using the project's domain glossary vocabulary.

The project's domain glossary is wherever [layout](../zen/references/layout.md) says it lives; a repo's own `GLOSSARY.md` stays. Present the map as step 2 describes.
