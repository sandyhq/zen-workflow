---
name: zen-help
description: Guides users through zen setup, /zen, and picking the skill, playbook, or principle for a task. Type /zen-help with a question.
---

# Zen help

Answer the user's question about zen, hand them a prompt they can send, and link the file the answer came from. For a help question, don't start the work. The user asked how, and a zen run spends real tokens, so let them send the prompt.

A message that asks for work, such as "use zen to fix this bug", is not a help question. Read [`zen`](../zen/SKILL.md) and do the work under it.

This file maps questions to the installed skills, playbooks, and the Pi mapping that own the answers. Read the matching source before answering. Its instructions take precedence over this map and any upstream guide, which describes Cursor and may differ from this port. The local links point into the installed plugin, so give the user the file's public copy: `https://github.com/sandyhq/zen/blob/main/plugins/zen/` followed by its path relative to the plugin root.

## Find out what they need

Infer the need from the message and the conversation. A named situation, such as "which skill reviews a PR?", goes straight to its section. If the need is still unclear, ask one multiple-choice question with these options, then answer only the section they pick:

- Get set up
- Start a task with `/zen`
- Pick a skill for a situation
- Fix a run that went wrong
- Make zen my own

Check the state that changes the answer, and mention it only when it does:

- For model or routing questions, identify the runtime and installation type, then read [`zen-setup`](../zen-setup/references/runtimes.md) for the sheet's location and how that runtime loads it. Check that configuration before saying whether defaults or overrides apply.
- No project `verify` or `verify-*` skill or other app harness means agents have no scripted way to drive the app. Mention `/create-verification-skill` when the question is about proving a change works.
- No formal verification skill in the project means no property is checked past what tests reach. Mention `/create-formal-verification-skill` when the question is about a race, an invariant, or another case tests rarely hit. When one exists and the code it covers changed after the commit it records as last in sync, mention `/maintain-formal-verification-skill` if the question touches that code.

When the model sheet is missing and it matters, ask whether the user wants to pick a model for each role and a default effort now. It matters when the user is new, the question is about setup or cost, or the answer depends on which models run. Ask at most once per chat. If the need is also unclear, ask both questions together. Offer two choices:

- Now: give them `/zen-setup` to type, and answer their question too.
- Later: answer their question, and add one line saying every role keeps its default model until they run `/zen-setup`.

## Get set up

1. Identify the user's runtime and whether they want a native plugin/package or skills-only installation. For Pi, give the install step in the [README](https://github.com/sandyhq/zen/blob/main/README.md#install-in-pi). For any other runtime, point its skills setting at `plugins/zen/skills`.
2. Read [`/zen-setup`](../zen-setup/SKILL.md), including its [Pi setup](../zen-setup/references/runtimes.md) table, before explaining model choices, effort, or sheet loading. After the model sheet, it offers once each to generate a verification skill and a formal verification skill for the project, unless the project already has one.
3. Offer a first task prompt with a goal and a check that can pass or fail, per [`references/prompting.md`](references/prompting.md). Use the current runtime's invocation syntax, `/skill:<name>` on Pi.

Before giving Pi-specific instructions or adapting a recipe for Pi, read the [Pi mapping](../zen/references/pi-tools.md). Its Mandate and override sheet section covers what loads into a Pi session and what does not.

If cost is the worry, say where the tokens go and how to spend fewer. zen spends extra tokens on subagents and review panels. Rerun `/zen-setup` and pick a lower effort or cheaper models. A role set to `auto` or `inherit-parent` runs on the chat's model, which costs less when the chat runs on a cheaper model. A shorter panel list runs fewer subagents, one for each entry. Save `/zen` for work that needs rigor.

## Start a task with `/zen`

`/zen` matches the task to a playbook, copies the playbook's steps into the todo list, and runs the other skills as the steps need them. A good prompt states the goal and how to tell it's done. It doesn't list skills, because a hand-written sequence tends to drop or reorder steps the playbook would keep. Read [`references/prompting.md`](references/prompting.md) before you help word one.

No zen hook ships, so nothing routes later tasks to `zen` on its own: invoke `zen` for each new task, or add a standing instruction to `AGENTS.md` or `CLAUDE.md`. Mid-chat, "new task" makes the mode match a fresh playbook. For subagent defaults, read [zen's Subagents section](../zen/SKILL.md#subagents) and, on Pi, the [Pi mapping](../zen/references/pi-tools.md).

## Pick a skill

The default answer is `/zen`, which runs most of the others when its steps need them. Name a skill directly when the user wants more or less of something than the playbook gives. Read the skill before you recommend it, and give one example prompt.

| The user wants to | Skill |
|---|---|
| Do any non-trivial task with rigor | [`/zen`](../zen/SKILL.md) |
| Be interviewed until the idea is sharp, one decision at a time, with the language and decisions recorded where [layout](../zen/references/layout.md) says | [`/grill`](../grill/SKILL.md) |
| Sharpen the project's domain language: challenge a fuzzy term, resolve an overloaded word, record a hard-to-reverse decision | [`/domain-modeling`](../domain-modeling/SKILL.md) |
| Check that the agent understood their goal and the problem before it starts | [`/in-your-own-words`](../in-your-own-words/SKILL.md) |
| Get a prompt rewritten deeper, not bigger, before sending it: what a top professional would add, their raw material and methods, and an outside check. It returns the prompt and doesn't do the task | [`/sharpen`](../sharpen/SKILL.md) |
| Learn the expert words for what they're building, including words borrowed from neighboring fields, with every cited source checked, and get their description rewritten with them | [`/reframe`](../reframe/SKILL.md) |
| Know how code works now, or where new code should live | [`/how`](../how/SKILL.md) |
| Know why code is shaped this way, or where a number came from | [`/why`](../why/SKILL.md) |
| Understand a change or subsystem, explained plainly | [`/teach`](../teach/SKILL.md) |
| Catch up on their own recent work on a topic | [`/recall`](../recall/SKILL.md) |
| Catch up on what changed in this chat since their last message, in plain words and small visuals, with every item waiting on them listed and decidable from the reply alone | [`/ketchup`](../ketchup/SKILL.md) |
| Catch up like `/ketchup`, in a short subtitled video of slides, with the waiting calls as text under it | [`/ketchup-video`](../ketchup-video/SKILL.md) |
| Know what a small diff could break outside itself | [`/blast-radius`](../blast-radius/SKILL.md) |
| Settle types and module shape before code that crosses a function boundary | [`/architect`](../architect/SKILL.md) |
| Get several attempts at one brief, merged into the best one | [`/arena`](../arena/SKILL.md) |
| Run parallel checks over slices, or race workers | [`/swarm`](../swarm/SKILL.md) |
| Have different models review a diff and try to break it | [`/interrogate`](../interrogate/SKILL.md) |
| Fix a bug test-first when a cheap local test exists | [`/tdd`](../tdd/SKILL.md) |
| Apply TypeScript rules to `.ts` or `.tsx` work | [`/typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| Strip comments before review, using a reviewer that didn't write them | [`/no-comments`](../no-comments/SKILL.md) |
| Clean AI tells out of prose | [`/unslop`](../unslop/SKILL.md) |
| Write docs, an RFC, a README, a PR description, or a commit message to a standard | [`/technical-writing`](../technical-writing/SKILL.md) |
| Hear the last reply again in plain words | [`/bro`](../bro/SKILL.md) |
| Give agents a scripted way to drive the app and prove behavior | [`/create-verification-skill`](../create-verification-skill/SKILL.md) |
| Bring a verification skill and its feature map back in line with the app | [`/maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| Formally verify a race, invariant, or other property that tests rarely reach | [`/create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| Bring a formal verification back in line after the code it covers changed, and learn whether a failure is drift or a bug | [`/maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| Show a PM or designer what the user sees as a chart checked by a TLA+ model, with the shortest path to each state that breaks a rule | [`/statechart`](../statechart/SKILL.md) |
| Vet a performance number before reporting or acting on it | [`/benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| Run a large or cross-cutting change, or one to review after stepping away | [`/figure-it-out`](../figure-it-out/SKILL.md) |
| Keep a decision log during a run, and review it afterward | [`/show-me-your-work`](../show-me-your-work/SKILL.md) |
| Questions only someone else can answer (client, domain expert) | [`/to-questionnaire`](../to-questionnaire/SKILL.md) |
| Steps only a human can do (account setup, keys, cutover) | [`/wizard`](../wizard/SKILL.md) |
| Scaffold course exercises in a course repo that uses the AI Hero exercise layout and linter | [`scaffold-exercises`](../scaffold-exercises/SKILL.md) |
| Pick a model for each role and a default effort | [`/zen-setup`](../zen-setup/SKILL.md) |
| Turn their own working habits into a personal mode skill | [`/automate-me`](../automate-me/SKILL.md) |
| Turn what a finished task taught into skill edits | [`/reflect`](../reflect/SKILL.md) |
| Stop agents from repeating the same mistakes in this repo | [`/correct`](../correct/SKILL.md) |
| Find their way around zen | `/zen-help` |

If a skill directory next to this one is missing from the table, read its frontmatter and route by its description. The `principle-*` directories are covered under principles below.

Close calls:

- `/how` explains what the code does. `/why` explains the reasons. `/teach` runs one or both and explains the result plainly.
- `/arena` gives every worker the same brief and merges the best parts. `/swarm` splits work into slices or a race and returns one report.
- `/interrogate` reviews the diff. `/blast-radius` looks for breakage outside the diff and proves the one fact that makes the change safe.
- `/recall` rebuilds context across recent chats. `/ketchup` covers only this chat since the user's last message. Resuming one specific chat or branch is the Session pickup playbook.
- `/figure-it-out` designs one rigorous run. The Autonomous run playbook drives one task to a finish condition.

Not in zen:

- zen has no driver skill of its own. The driver policy in zen's Non-negotiables names the `run` skill and a project `verify` skill.
- `/loop` is a Claude Code bundled skill, and the **plugin-dev:skill-development** skill is Claude Code's skill-authoring guidance.
- zen has no orchestrate skill. If the slash menu shows an orchestrate command, another plugin provides it.

## Playbooks and principles

Playbooks are step lists inside `/zen`, not skills, so they have no slash command. Inside `/zen`, describing the task picks one, and these phrases name one directly:

- "babysit this pr" or "check on pr 123" runs Babysit. It drives the PR to merge-ready and stops there. It doesn't merge unless the user asks to merge, land, or ship.
- "land the stack" runs Shipping.
- "take over this branch" runs Session pickup.
- "pause safely" runs Pause safely. "hand this off" runs its [Handoff](../zen/playbooks/pause-safely.md#handoff-a-checkpoint-that-travels) section: a checkpoint that travels to a new harness, directory or colleague.
- "triage these issues" or "go through the incoming bug reports" runs [Triage](../zen/playbooks/triage.md), the on-ramp for work that arrived raw.
- "chart the way to <destination>" or "this is too foggy for one session" runs [Wayfinding](../zen/playbooks/wayfinding.md), a map of decision tickets resolved one at a time.
- "full autopilot on this queue" runs [Autopilot-full](../zen/playbooks/autopilot-full.md). "stack them, don't ship" runs [Autopilot-stack](../zen/playbooks/autopilot-stack.md). Read the selected playbook's merge rules before explaining what runs unattended.
- "run the eval playbook" runs Eval.

Without `/zen`, a phrase such as "babysit this pr" can start zen's standalone [`/babysit`](../babysit/SKILL.md) skill instead. The [Playbooks section](../zen/SKILL.md#playbooks) lists every playbook and when it applies. Read [Babysit](../zen/playbooks/babysit.md) or [Shipping](../zen/playbooks/shipping.md) for the port's PR workflow.

zen has no planning skill. Claude Code's plan mode works alongside it. For work that spans phases or stacked PRs, asking `/zen` for a plan runs the [Multi-phase plan playbook](../zen/playbooks/multi-phase-plan.md), which writes the plan and doesn't implement it. For a design question, the Prototype playbook or `/architect` settles it in code first.

Principles are one-rule skills that `/zen` reads and cites in its replies. The user rarely invokes one. They steer with the names instead, as in "apply prove it works. show me the real output." On Claude Code the `principle-*` leaves are hidden from the slash menu and `/zen` reads them by path. On Pi, `disable-model-invocation: true` leaves them out of the model's skill list, and `/zen` reads them by path. The [Principles index](../zen/SKILL.md#principles) lists them.

## Route a situation

When the user describes a situation and not a skill (an idea they cannot start, a pile of incoming bug reports, a session that has run long), route it to a flow. The router is [Routing a situation to a flow](references/flows.md): the main flow from idea to ship (Frame with [`grill`](../grill/SKILL.md), the [Generation](../zen/playbooks/generation.md) steps, the build and review playbooks, the close), the on-ramps for Triage, Bug fix and Wayfinding, codebase health, the vocabulary layer, the standalones, and the five questions to ask at a phase boundary. Read [Phase boundaries](references/PHASE-BOUNDARIES.md) when the question is what to do with a long session's context: continue, `/clear`, a handoff, a subagent or `/compact`, in that order.

Recommend the next thing to type and stop. Read the SKILL.md or playbook of every skill you name, since a one-line summary misleads. The skills that set `disable-model-invocation`, the `principle-*` leaves among them, are installed even when the harness leaves them out of its skill list.

## Matt's skill names

zen folded github.com/mattpocock/skills (MIT, pinned at fe3b143) into its own skills and playbooks, with no duplicates. Each line names Matt's skill and the one zen home that now does its job. The full record, one row per Matt file with its destination and what was dropped, is [the manifest](../zen/references/mattpocock/manifest/). The licence and notice are in [`../zen/references/licenses/`](../zen/references/licenses/).

- Matt's `ask-matt` → this skill: [Routing a situation to a flow](references/flows.md) and [Phase boundaries](references/PHASE-BOUNDARIES.md).
- Matt's `grill-with-docs`, `grill-me`, `grilling`, `batch-grill-me` → [`grill`](../grill/SKILL.md), and Frame in [Generation](../zen/playbooks/generation.md) step 2.
- Matt's `domain-modeling`, `ubiquitous-language` → [`domain-modeling`](../domain-modeling/SKILL.md).
- Matt's `to-spec` (once `to-prd`) → [Generation](../zen/playbooks/generation.md) step 2.
- Matt's `to-tickets`, `to-issues`, `to-plan`, `prd-to-plan` → [Multi-phase plan](../zen/playbooks/multi-phase-plan.md).
- Matt's `implement` → [Feature](../zen/playbooks/feature.md).
- Matt's `implement-spec` → [Generation](../zen/playbooks/generation.md) step 4, the Build step.
- Matt's `code-review` → [`thermos`](../thermos/SKILL.md) (its [code-review guide](../thermos/references/code-review-guide.md)) and [Generation](../zen/playbooks/generation.md) step 6, the Review step.
- Matt's `setup-matt-pocock-skills` → [Layout](../zen/references/layout.md) and [`zen-setup`](../zen-setup/SKILL.md).
- Matt's `triage`, `github-triage`, `qa`, `triage-issue` → [Triage](../zen/playbooks/triage.md).
- Matt's `wayfinder` (once `pathfinder`) → [Wayfinding](../zen/playbooks/wayfinding.md).
- Matt's `research` → [Investigation](../zen/playbooks/investigation.md).
- Matt's `tdd` → [`tdd`](../tdd/SKILL.md).
- Matt's `diagnosing-bugs` → [Bug fix](../zen/playbooks/bug-fix.md), section [Hard bugs: the diagnosis loop](../zen/playbooks/bug-fix.md#hard-bugs-the-diagnosis-loop).
- Matt's `prototype` → [Prototype](../zen/playbooks/prototype.md), with its [guide](../zen/references/prototype/guide.md).
- Matt's `resolving-merge-conflicts` → [`fix-merge-conflicts`](../fix-merge-conflicts/SKILL.md).
- Matt's `codebase-design`, `design-an-interface` → [`architect`](../architect/SKILL.md).
- Matt's `improve-codebase-architecture`, `request-refactor-plan` → [Refactoring](../zen/playbooks/refactoring.md).
- Matt's `setup-ts-deep-modules`, `migrate-to-shoehorn` → [`typescript-best-practices`](../typescript-best-practices/SKILL.md).
- Matt's `pr` → [Opening a PR](../zen/playbooks/opening-a-pr.md).
- Matt's `retro` → [`reflect`](../reflect/SKILL.md) and [`correct`](../correct/SKILL.md).
- Matt's `setup-pre-commit`, `git-guardrails-claude-code` → [`correct`](../correct/SKILL.md), which turns a repeated mistake into a check.
- Matt's `writing-for-agents` (once `writing-great-skills`), `write-a-skill` → [Authoring a skill](../zen/playbooks/authoring-a-skill.md), with [writing for agents](../zen/references/authoring-a-skill/writing-for-agents.md) and the [skill checklist](../zen/references/authoring-a-skill/skill-checklist.md).
- Matt's `teach` → [`teach`](../teach/SKILL.md), as its course mode.
- Matt's `wait-what`, `caveman` → [`bro`](../bro/SKILL.md).
- Matt's `zoom-out` → [`how`](../how/SKILL.md).
- Matt's `perfect-docs`, `writing-fragments`, `writing-shape`, `writing-beats`, `edit-article` → [`technical-writing`](../technical-writing/SKILL.md).
- Matt's `chief-of-staff`, `software-factory`, `loop-me` → [Autopilot-full](../zen/playbooks/autopilot-full.md) and [Autonomous run](../zen/playbooks/autonomous-run.md).
- Matt's `wizard` → [`wizard`](../wizard/SKILL.md).
- Matt's `to-questionnaire` → [`to-questionnaire`](../to-questionnaire/SKILL.md).
- Matt's `scaffold-exercises` → [`scaffold-exercises`](../scaffold-exercises/SKILL.md).
- Matt's `handoff`, `claude-handoff` → [Pause safely](../zen/playbooks/pause-safely.md#handoff-a-checkpoint-that-travels) writes it and [Session pickup](../zen/playbooks/session-pickup.md#picking-up-a-handoff) reads it.
- Matt's `obsidian-vault` → not folded; the manifest records why.

## Fix a run that went wrong

| Symptom | Fix |
|---|---|
| The mode stopped applying after a few turns | No zen hook ships, so nothing re-applies the mode. Invoke `zen` for each task, or add a standing instruction to `AGENTS.md` or `CLAUDE.md`. |
| A question got treated as the next step of the last task | Say "new task", or say the turn doesn't need the mode. |
| A new model choice had no effect | Read [zen-setup](../zen-setup/references/runtimes.md) and, on Pi, the [Pi mapping](../zen/references/pi-tools.md), then check its sheet location and loading method. |
| Runs cost more than expected | See the cost paragraph under Get set up. |
| A skill didn't load on its own | Read its description and the current runtime's skill-loading instructions. Invoke it explicitly when needed; `/zen` doesn't run every skill. |
| Parallel agents overwrote each other | Give each agent its own worktree. |
| An overnight run moved but finished nothing | Read [Autonomous run](../zen/playbooks/autonomous-run.md) and the current runtime's wake mechanism. For a queue, read the selected Autopilot playbook above. Give the run a check that can pass or fail. |
| The reply claims success from a green build | Ask for the real command, flow, stored value, or profile. That's the prove-it-works principle. |

For a run that drifts, [`references/prompting.md`](references/prompting.md) has one-line steers, and [`references/recipes.md`](references/recipes.md) has prompts to adapt.

## Make zen my own

- [`/automate-me`](../automate-me/SKILL.md) drafts a personal mode skill from the user's own history, to use alongside `/zen`.
- [`/reflect`](../reflect/SKILL.md) after a session turns its lessons into skill edits the user approves.
- `/zen write a skill for <workflow>` runs the authoring playbook. The eval playbook tests a skill change blind.
- Fix a misbehaving skill in its own PR, not inside the feature work where it went wrong.

## Reply

Lead with the answer. Give at most one example prompt in a code block, adapted from [`references/recipes.md`](references/recipes.md) when one fits, then the link to that file. Keep it short unless the user asked for the whole map.
