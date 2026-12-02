---
title: "principle-separate-before-serializing-shared-state"
generated: true
---

# principle-separate-before-serializing-shared-state

::: v-pre
Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant.
:::

Source: [`plugins/zen/skills/principle-separate-before-serializing-shared-state/SKILL.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/principle-separate-before-serializing-shared-state/SKILL.md)
