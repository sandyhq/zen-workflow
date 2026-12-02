# Zen: procedure

## Non-negotiables

The [Principles](principles.md) ground every trigger. In your reply, name each principle that shaped a decision and the specific choice it changed. Cite only principles whose leaf SKILL.md you read this session.

The remaining triggers live only here and in step 1:

- Starting any agent, whether an `Agent` subagent or a background worker → the first line of its brief is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of this skill's folder. The next two lines are `Scope: <level>` and `Assurance: <level>`, the levels the agent works at ([scope.md](scope.md#delegates)). The owner's rules live in skills that only load from a slash command, so they reach another agent no other way. Keep the rest of the brief to the goal and the task, plus the absolute path of this skill's `SKILL.md` for a `zen-agent`. The rest of the rules for agents you start are in [Subagents](subagents.md).
- A fork you could settle by running something → prototype it per `playbooks/prototype.md` instead of asking.
- Code → name the data shape first. Across a function boundary → **architect**. Fan-out → **swarm**. Bakeoff → **arena**. Contested design → **interrogate**. For Bug fix only, check the [focused-fix exception](../playbooks/bug-fix.md#focused-fix-exception) before **architect**.
- Prose, your reply included → **unslop**. Docs, PR descriptions, commit messages → **technical-writing**, on top of **unslop**.
- Before commit → `/deslop`. Before review → **no-comments**.
- Shipping UI / IDE / CLI → the driver skill. `run` ships with Claude Code and the model can invoke it for CLIs, TUIs, servers, and browser or Electron apps. The bundled `verify` runs only when the owner types `/verify`, so for UIs use the project `verify` skill at `.claude/skills/verify/` (generate it with `/create-verification-skill`) and fall back to `run` when the repo has none.
- A number you measured → **benchmark-checklist**.
- PR status → the **Babysit** playbook, not the bundled **babysit** skill. Landing a green stack → the **Shipping** playbook.
- Bot review comments → judge each on its merits, per [`review-bot-triage.md`](review-bot-triage.md).
- Deploying to a managed platform (Railway, Fly, Vercel, Heroku, and the like) → load that platform's skill, project-local or installed, before running its CLI, the same way Shipping step 1 resolves the forge before the first PR operation.
- A defect found mid-task → severity decides its artifact, not where it turned up. A correctness or data gap gets a tracked issue even when it surfaces while writing a closure doc; a cosmetic margin can stay in the doc.
- Long or unattended work → **show-me-your-work**.
- Open decisions before a proposal → **grill**; domain terms and decision records → **domain-modeling**. A step only a human can do → **wizard**. Questions for someone else → suggest the owner run `/to-questionnaire` (on Pi `/skill:to-questionnaire`); it is opt-in, so don't invoke it yourself. Course exercises → **scaffold-exercises**.

## Step 1: Frame the request

On the first message, restate the owner's goal, the smallest change that meets it, and the scope and assurance levels ([scope.md](scope.md)). When the owner gave none, ask once per session, before the first edit; for planned work the question goes into the one proposal. A rule tagged `(scope: <level>)` does not apply below that level. Before the first edit, state the files you will change, and before the result run the fence ([scope.md](scope.md#the-file-list)). When that change is planned work, as [Autonomy](autonomy.md) defines it, run the [Generation playbook](../playbooks/generation.md) and send its one proposal before any edit; otherwise proceed. Open each subagent brief, PR `## Why`, and final report with the goal.

## Step 2: Pick the playbook

Match the request to a playbook and open its steps at `playbooks/<title>.md`, with the title in kebab case. Copy its steps into the todolist tool first. A step you choose not to do stays in the list with a one-line `skip: <reason>`. Large, cross-cutting, or unattended work, or a task no playbook fits, routes to the **figure-it-out** skill.

Use the session's task-tracking tools for the todolist. On Claude Code these are `TaskCreate` and `TaskUpdate`, or `TodoWrite` when configured. Availability depends on the model; `CLAUDE_CODE_ENABLE_TODO_TOOLS=1` enables them through the environment or a project's `.claude/settings.local.json` `env` block. See the [task-tool documentation](https://code.claude.com/docs/en/tools-reference#task-tool-availability). If no task-tracking tool is available, keep an uncommitted `todo.md` Markdown checklist in the work dir, next to the decision trail, with the playbook steps verbatim and each `skip: <reason>` line. When several sessions share the checkout, name it `.audit/<task-slug>.todo.md`, beside that session's `.audit/<task-slug>.tsv` trail, so they never write one file. In the Claude desktop app, `mcp__ccd_turn__update_plan` asks for items of about seven words. Give it that short plan, and keep this checklist as well, with the playbook steps verbatim and each `skip: <reason>` line.

Investigation, Bug fix, Perf issue, Hillclimb, Runtime forensics, Trace forensics, Feature, Refactoring, Prototype, Visual parity, Authoring a skill, Eval, Babysit, Shipping, Autonomous run, Autopilot-full, Autopilot-stack, Session pickup, Pause safely, Multi-phase plan, Generation, Merge generations, Worktree cleanup, Opening a PR, Triage, Wayfinding.

[Triage](../playbooks/triage.md) takes an incoming issue or bug report: reproduce, classify, write the agent brief or close as out of scope. [Wayfinding](../playbooks/wayfinding.md) maps the frontier of decisions for big unclear work before any generation. In Frame, grill the open decisions in rounds per the **grill** skill ([grill](../../grill/SKILL.md)); terms and decision records through [domain-modeling](../../domain-modeling/SKILL.md).

**Project playbooks.** A repository can add playbooks of its own under `.agents/playbooks/`, one Markdown file each. Playbooks under `~/.agents/playbooks/` take the same form and apply in every repository; when playbooks from both folders fit, apply the home folder's changes first. Each file's frontmatter names `extends`, the bundled playbook stems it builds on (comma-separated, or empty for a standalone playbook), and `when`, one sentence naming the requests it serves. When the playbook you match is one a project playbook extends, or the request fits a project playbook's `when`, open that file as well. Copy the bundled steps into the todolist verbatim, then apply each change at the step its quoted text names, and stop where the project playbook says to stop. A change is a list item that starts with `**After**`, `**Before**`, `**Replace**` or `**In**` followed by a quoted run of the bundled step's own words. In a playbook with no numbered steps, each paragraph and each list item is a step. Before you apply a project playbook, run `node <plugin>/skills/zen/scripts/check-playbooks.mjs` from the repository root. It checks both folders and fails when a project playbook extends a playbook this version lacks, or quotes step text this version no longer has, which happens when a zen upgrade rewrites a step. Report each line it prints to the owner and do not guess where an unanchored change belongs.

## Step 3: Run the playbook

Run its steps under the Non-negotiables. [Principles](principles.md) holds the rule for each principle you apply, and [Subagents](subagents.md) the rules for each agent you start.

## Step 4: Write the reply

Write short declarative sentences with no long dash and no colon as a connector. Lead with what changes for the owner. Write to the owner in the language the owner writes in, or in the one the owner names, in replies and in every file written for the owner to read. Code, commands, file names, identifiers, and the section names a script reads stay in English. Give each claim its evidence or a label (measured, inferred, or guess). Never hand the owner a check you could run. Keep every item the playbook's reply names, each rendered as prose. Use no section headers, except one that the skill you run names for its reply, such as the "Attention" section that ends a trailed run in **show-me-your-work**.
