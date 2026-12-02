### Authoring or modifying a skill

**You own the skill's voice.**

1. Gather requirements, in the one message of the proposal. Ask the owner what task or domain the skill covers, what specific use cases it should handle, whether it needs executable scripts or just instructions, and any reference materials to include.
2. Use the **plugin-dev:skill-development** skill (Claude Code's authoring guidance for SKILL.md files), and read [writing for agents](../references/authoring-a-skill/writing-for-agents.md), the reference for any document an agent consumes. For a skill, add its [skill mechanics](../references/authoring-a-skill/SKILL-MECHANICS.md) (frontmatter, the invocation choice, router skills). The terms are in the [glossary](../references/authoring-a-skill/GLOSSARY.md), and [the guide](../references/authoring-a-skill/writing-for-agents-guide.md) answers the common questions. Draft the skill: SKILL.md in the contract shape, at most 60 lines, its steps in `references/procedure.md`, further reference files when the content grows too long, and utility scripts if deterministic operations are needed. The skill's structure, template, description rules, and when to add scripts or split files are in [the skill checklist](../references/authoring-a-skill/skill-checklist.md). For a principle or a lens (a skill that changes how the agent decides, not what it changes), read [mindset](../references/authoring-a-skill/mindset.md) first.
3. Validate the skill: frontmatter has `name` and `description`, referenced files exist, cross-skill links resolve. Walk the review checklist in [the skill checklist](../references/authoring-a-skill/skill-checklist.md).
4. Test cases if structural. Skip if subjective.
5. Present the draft in the result: does it cover the use cases, is anything missing or unclear, should any section be more or less detailed.
6. Run **Opening a PR**.

When in doubt, delete. Keep only prose that changes a decision. Tell it to do the thing and skip the reason. Explain only when the rule is confusing without one. Match tone to scope. Point at structural sources (types, READMEs, config) per the **encode-lessons-in-structure** principle skill. Delegate to other skills by path. Don't restate. A workflow you keep hitting but isn't captured → propose a new skill.

**Reply:** summary of the skill, key design decisions, validation notes.
