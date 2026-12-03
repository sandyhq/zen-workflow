---
title: "FAQ"
---

# FAQ

Short answers, each with a link to the page that has the detail.

## Install and setup

**What does zen install?**
On Claude Code: a plugin with 83 skills and 4 agent types (`zen:zen-agent`, `zen:comment-sicko`, `zen:thermo-nuclear-review-subagent`, `zen:thermo-nuclear-code-quality-review-subagent`). It ships no hooks.
On Pi: a package of the same skills and nothing else. Pi lists the 56 that the model may load. The 25 [principles](../learn/8-the-layers.md) and the opt-in skills stay off the list.

**Do I need both runtimes?**
No. Pick one quick start: [Pi](../quickstart/pi.md) or [Claude Code](../quickstart/claude-code.md). A [generation](../learn/3-the-generation.md) started in one can continue in the other, because its state is in git.

**Why does `/zen` not work on Claude Code?**
Plugin commands carry the plugin name: `/zen:zen`, `/zen:how`, `/zen:thermos`.

**Why does nothing happen until I type a command on Pi?**
zen injects nothing into a Pi session. Type `/skill:zen`, or add a standing instruction to your `AGENTS.md`. Skills still load on their own when a request matches their description.

**Why can't I find the principles in the skill list?**
A principle sets `disable-model-invocation: true`. Skills and playbooks read it by path. The list is on [Principles](../reference/principles.md).

**Do I have to configure models?**
No. Each role has a default. Run [`zen-setup`](../reference/skills/zen-setup.md) when you want other models, other efforts, or a cheaper panel. See [Models and cost](./models-and-cost.md).

## Working with zen

**Does every request become a generation?**
No. Only [planned work](../learn/3-the-generation.md) does: work that leaves open a decision you would judge, such as the shape of an interface or a choice between designs. Small planned work at assurance `standard` takes the [light path](../learn/3-the-generation.md), with no goal file. A bug fix, an investigation or a question has no [proposal](../learn/2-promises-and-the-proposal.md) at all.

**Why did the agent stop after its proposal?**
Planned work asks once before the build. The agent ends its turn and waits for your [yes](../learn/2-promises-and-the-proposal.md), even in a headless run. Say "don't stop" or "run until done" at the start if you want it to keep going.

**Can I ask for a plan without starting the build?**
Yes. Ask `zen` for a plan only. It returns the plan in chat unless you ask for a file. It does not change product files or open issues. If you later ask it to build the feature, the plan supplies context, not approval of the [proposal](../learn/2-promises-and-the-proposal.md).

**What counts as done?**
A [check](../learn/1-tasks-and-checks.md) that passed on a clean checkout of `HEAD`, run by `generation.mjs check`. "It builds" is not done.

**Where is the state of my work?**
In `.work/goal.md`, committed on the branch, plus [backlog notes](../learn/4-where-state-lives.md) and `.work/memory.md`. A closed generation leaves a [lineage file](../learn/4-where-state-lives.md) in `lineage/`. See [Learn 4](../learn/4-where-state-lives.md).

**My session died. Did I lose the work?**
Not what was committed. Start a new session and run `/zen`; it resumes from the `next:` line of `generation.mjs status`. See [Fix a run that went wrong](./fix-a-run-that-went-wrong.md).

**Can I hand work from Claude Code to Pi?**
Yes. Commit, then start the other runtime in the same checkout and run zen; it reads the goal file. To carry the live thread too, ask zen for a handoff, which writes a file the next session reads. See [Pause safely](../reference/playbooks.md#pause-safely).

**Does zen push or merge?**
It pushes the generation's own branch and opens a pull request. It never pushes the default branch, and it merges only on your yes to that merge. See [What zen never does without asking](./what-zen-never-does-without-asking.md).

**Do I need an issue tracker?**
No. `.work/backlog/` and the plan steps in the goal file are the home of the work. A tracker is an optional mirror, set up by `zen-setup`. When the two differ, the file in git rules.

## Workers and review

**How do workers run on Pi?**
zen adds no tools to Pi. The lead delegates through the harness's own tool where it has one, and otherwise builds the steps one after another. See [Learn 6](../learn/6-delegates-and-reviews.md).

**Why does the review need another model family?**
A reviewer of the author's own [model family](../learn/6-delegates-and-reviews.md) tends to share its blind spots. In the [Matt Pocock fold](./case-study-matt-pocock-fold.md), a GPT reviewer found 16 problems in Claude's work while every loss check passed.

**I only have Claude models. Can I use generations?**
You can frame, build and check. The [review](../learn/6-delegates-and-reviews.md) gate stays closed: zen records `BLOCKED: independent review` and does not call the work merge-ready. Work that does not depend on the review goes on.

**What is a cold trial for?**
It tests instructions, such as a skill or a docs page. A fresh agent that read only those instructions answers questions against a key written before it started. See [Learn 6](../learn/6-delegates-and-reviews.md).

## Finding things

**Which skill do I use?**
Look it up in [Choose the right skill](./choose-the-right-skill.md), or ask [`zen-help`](../reference/skills/zen-help.md). It names the skill or playbook and the request to send, and starts nothing.

**When do I type a skill myself instead of `/zen`?**
When you want more or less than the [playbook](../learn/8-the-layers.md) gives, such as a review of a branch you built by hand with [`thermos`](../reference/skills/thermos.md). See [Learn 9](../learn/9-the-map.md).

**How do I change how zen works for my team?**
Use a model sheet, lessons in `AGENTS.md`, project playbooks, or a project skill. See [Customize zen](./customize-zen.md).

## Try it

```text
/zen-help I have a vague idea for a feature and don't know where to start
```

On Claude Code: type `/zen:zen-help`.
On Pi: type `/skill:zen-help`.
