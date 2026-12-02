---
title: "Playbooks"
generated: true
---

# Playbooks

A [playbook](/learn/8-the-layers) is the list of steps [`zen`](/reference/skills/zen) follows for one kind of work. This page has one section per playbook: its title, its opening statement and a link to its source. It is generated from `plugins/zen/skills/zen/playbooks/` by `node docs/tools/docs.mjs gen`. Do not edit it by hand.

## Authoring or modifying a skill {#authoring-a-skill}

::: v-pre
You own the skill's voice.
:::

Source: [`plugins/zen/skills/zen/playbooks/authoring-a-skill.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/authoring-a-skill.md)

## Autonomous run {#autonomous-run}

::: v-pre
You own the exit condition. Define done, then drive to it without stopping.
:::

Source: [`plugins/zen/skills/zen/playbooks/autonomous-run.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/autonomous-run.md)

## Autopilot-full {#autopilot-full}

::: v-pre
You own the verdicts, never the PRs. One owner carries each PR from build to merge-ready, and nothing merges until your swarm, which never wrote the code, has proven the code that lands and the operator has clicked the merge.
:::

Source: [`plugins/zen/skills/zen/playbooks/autopilot-full.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/autopilot-full.md)

## Autopilot-stack {#autopilot-stack}

::: v-pre
Run the Autopilot-full playbook, but do not merge.
:::

Source: [`plugins/zen/skills/zen/playbooks/autopilot-stack.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/autopilot-stack.md)

## Babysit {#babysit}

::: v-pre
You own the merge frontier. Declare a mode, clear one PR at a time, stop where the human's call begins.
:::

Source: [`plugins/zen/skills/zen/playbooks/babysit.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/babysit.md)

## Bug fix {#bug-fix}

::: v-pre
You own this task. Plan, review, verify.
:::

Source: [`plugins/zen/skills/zen/playbooks/bug-fix.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/bug-fix.md)

## Eval {#eval}

::: v-pre
You own the experiment design. Plan, blind, run, synthesize.
:::

Source: [`plugins/zen/skills/zen/playbooks/eval.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/eval.md)

## Feature {#feature}

::: v-pre
You own the design. Plan, review, verify.
:::

Source: [`plugins/zen/skills/zen/playbooks/feature.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/feature.md)

## Generation {#generation}

::: v-pre
You own one goal from the owner's yes to the merge. Its state lives in `.work/goal.md`, committed on the goal's branch, so any session in any runtime resumes it from git.
:::

Source: [`plugins/zen/skills/zen/playbooks/generation.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/generation.md)

## Hillclimb {#hillclimb}

::: v-pre
You own the metric and the experiment's integrity. Supervise and review. Delegate the attempts.
:::

Source: [`plugins/zen/skills/zen/playbooks/hillclimb.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/hillclimb.md)

## Investigation {#investigation}

::: v-pre
You own the answer. Plan, route, write.
:::

Source: [`plugins/zen/skills/zen/playbooks/investigation.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/investigation.md)

## Merge generations {#merge-generations}

::: v-pre
You own one result from two generations that changed the same base in parallel. Settle what must hold before you merge the code, so each conflict follows a rule instead of a guess.
:::

Source: [`plugins/zen/skills/zen/playbooks/merge-generations.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/merge-generations.md)

## Multi-phase or multi-PR plan {#multi-phase-plan}

::: v-pre
You own the plan, not the code. The plan is a checklist an owner runs box by box and the operator audits from the evidence.
:::

Source: [`plugins/zen/skills/zen/playbooks/multi-phase-plan.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/multi-phase-plan.md)

## Opening a PR {#opening-a-pr}

::: v-pre
Invoked at the end of every other playbook.
:::

Source: [`plugins/zen/skills/zen/playbooks/opening-a-pr.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/opening-a-pr.md)

## Pause safely {#pause-safely}

::: v-pre
You own a clean stop. Leave a checkpoint a cold-start agent can resume from.
:::

Source: [`plugins/zen/skills/zen/playbooks/pause-safely.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/pause-safely.md)

## Perf issue {#perf-issue}

::: v-pre
You own the measurement story. Plan, review, verify the numbers.
:::

Source: [`plugins/zen/skills/zen/playbooks/perf-issue.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/perf-issue.md)

## Prototype {#prototype}

::: v-pre
You own the design decision, not the code. The prototype is a throwaway instrument. The real build follows Feature.
:::

Source: [`plugins/zen/skills/zen/playbooks/prototype.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/prototype.md)

## Refactoring {#refactoring}

::: v-pre
You own the contract. The structure changes. The behavior does not.
:::

Source: [`plugins/zen/skills/zen/playbooks/refactoring.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/refactoring.md)

## Runtime forensics {#runtime-forensics}

::: v-pre
You own the diagnosis. Instrument the live process, don't theorize from source.
:::

Source: [`plugins/zen/skills/zen/playbooks/runtime-forensics.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/runtime-forensics.md)

## Session pickup {#session-pickup}

::: v-pre
You own the resume point. Read the prior trail, don't redo it.
:::

Source: [`plugins/zen/skills/zen/playbooks/session-pickup.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/session-pickup.md)

## Shipping {#shipping}

::: v-pre
You own what lands. Verify each PR independently, land only the verified run from the root, then keep your hands off the stack.
:::

Source: [`plugins/zen/skills/zen/playbooks/shipping.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/shipping.md)

## Trace forensics {#trace-forensics}

::: v-pre
You own the diagnosis from the artifact.
:::

Source: [`plugins/zen/skills/zen/playbooks/trace-forensics.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/trace-forensics.md)

## Triage {#triage}

::: v-pre
You own the intake: the verdict, the state and the brief. Plan, verify, write.
:::

Source: [`plugins/zen/skills/zen/playbooks/triage.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/triage.md)

## Visual parity {#visual-parity}

::: v-pre
You own pixel-exact equivalence. The baseline is the spec. You do not touch it.
:::

Source: [`plugins/zen/skills/zen/playbooks/visual-parity.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/visual-parity.md)

## Wayfinding {#wayfinding}

::: v-pre
You own the map, not the build. Plan, don't do.
:::

Source: [`plugins/zen/skills/zen/playbooks/wayfinding.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/wayfinding.md)

## Worktree and simulator cleanup {#worktree-cleanup}

::: v-pre
No opening statement. The playbook starts with a numbered list of steps.
:::

Source: [`plugins/zen/skills/zen/playbooks/worktree-cleanup.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen/playbooks/worktree-cleanup.md)
