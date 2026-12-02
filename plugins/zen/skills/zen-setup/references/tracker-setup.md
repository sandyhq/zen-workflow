# Tracker setup (Setup Matt Pocock's Skills)

The optional tracker step of `/zen-setup` (step 10), folded from Matt Pocock's `setup-matt-pocock-skills`. It answers three questions about one repo: where issues live, what the triage labels are called, and where the domain docs sit. It records the answers as markdown files under `docs/agents/`. Those files are the only thing that varies between repos. [Layout](../../zen/references/layout.md#issue-tracker-and-domain-docs) says what those files are for: `.work/backlog/` and `goal.md` stay the home of work, and the tracker is an optional mirror of them.

Scaffold the per-repo configuration that the engineering skills and playbooks assume:

- **Issue tracker**: where issues live (GitHub by default; local markdown is also supported out of the box)
- **Triage labels**: the strings used for the five canonical triage roles
- **Domain docs**: where `GLOSSARY.md` and ADRs live, and the consumer rules for reading them

This is a prompt-driven step, not a deterministic script. Explore, present what you found, confirm with the owner, then write. It reads your `git remote`, `AGENTS.md` or `CLAUDE.md` and `GLOSSARY.md`, proposes what it found, and waits for you to confirm before it writes anything.

## Process

### 1. Explore

Look at the current repo to understand its starting state. Read whatever exists; don't assume:

- `git remote -v` and `.git/config`: is this a GitHub repo? Which one?
- `AGENTS.md` and `CLAUDE.md` at the repo root: does either exist? Is there already an `## Agent skills` section in either?
- `GLOSSARY.md` and `GLOSSARY-MAP.md` at the repo root, and the legacy `CONTEXT.md` / `CONTEXT-MAP.md`. If a legacy file exists, offer to `git mv` it to its `GLOSSARY` name and rewrite those names in `docs/agents/domain.md`.
- `docs/adr/`, `docs/decisions/` and any `src/*/docs/adr/` directories
- `docs/agents/`: does this step's prior output already exist?
- `.work/backlog/` and `.scratch/`: a sign that a local-markdown issue tracker convention is already in use
- Is the Triage playbook in use? (Matt checks for a `triage` skill folder alongside this one, or `triage` in your available skills; zen ships it as [`playbooks/triage.md`](../../zen/playbooks/triage.md), so Section B runs whenever the repo triages incoming issues.) Does the mirror carry plan steps (the spec and its tickets)? Publishing them applies `ready-for-agent` and `ready-for-human`, so Section B runs then too. These two decide whether Section B runs at all.
- Monorepo signals: a `pnpm-workspace.yaml`, a `workspaces` field in `package.json`, or a populated `packages/*` with its own `src/`. These are present only in a genuinely large multi-package repo; their absence means single-context, which is almost every repo.

### 2. Present findings and ask

Summarise what's present and what's missing. Then take the sections in order. One section, one answer, then the next.

Lead each section with the recommended answer so the owner can accept it in a word. Give a one-line explainer only when the choice genuinely branches; skip the section entirely when exploration already settled it (Section B when nobody triages and the mirror carries no plan steps, Section C when there's no monorepo).

**Section A: Issue tracker.**

> Explainer: The "issue tracker" is where issues are mirrored for this repo. Skills like `to-tickets`, `triage`, and `to-spec` (zen's Multi-phase plan and Triage playbooks, and the spec in `goal.md`) read from and write to it. They need to know whether to call `gh issue create`, write a markdown file under `.work/backlog/`, or follow some other workflow you describe. Pick the place you actually track work for this repo.

Default posture: these skills were designed for GitHub. If a `git remote` points at GitHub, propose that. If a `git remote` points at GitLab (`gitlab.com` or a self-hosted host), propose GitLab. Otherwise (or if the owner prefers), offer:

- **GitHub**: issues live in the repo's GitHub Issues (uses the `gh` CLI)
- **GitLab**: issues live in the repo's GitLab Issues (uses the [`glab`](https://gitlab.com/gitlab-org/cli) CLI)
- **Local markdown**: issues live as files in this repo, under `.work/backlog/` (or `.scratch/<feature>/` where the repo already uses it) (good for solo projects or repos without a remote)
- **Other** (Jira, Linear, etc.): ask the owner to describe the workflow in one paragraph; the step will record it as freeform prose

Record the choice in `docs/agents/issue-tracker.md`. The GitHub and GitLab templates carry a "PRs as a request surface" flag, defaulted **off**. Leave it off and don't raise it: an owner who wants external PRs in the triage queue can flip the flag in the file later.

A GitHub or GitLab tracker needs a reachable repo. When the owner picks one and no `git remote` points at that host, get the repo URL from them and wire it up (`git init` when there is no repo, `git remote add origin <url>`) before going further. Done when `gh repo view` / `glab repo view` prints the project from inside this directory; if it can't, stop and tell the owner what's missing.

**Section B: Triage label vocabulary.** Matt's skill skips this section entirely if the repo does not triage incoming issues (exploration told you), since an unused playbook needs no labels. In zen, run it whenever the mirror carries plan steps as well, since publishing them labels each `AFK` step `ready-for-agent` and each `HITL` step `ready-for-human` ([Multi-phase plan](../../zen/playbooks/multi-phase-plan.md#publishing)); skip it only when the tracker mirrors neither triage nor plan steps.

If it does, ask exactly one question:

> Do you want to keep the default triage labels? (recommended: **yes**)

The defaults are the five canonical roles, each label string equal to its name: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. On **yes**, write them as-is. Only if the owner says no, usually because their tracker already uses other names (e.g. `bug:triage` for `needs-triage`), collect the overrides so triage applies existing labels instead of creating duplicates.

**Section C: Domain docs.** Default to **single-context** (one `GLOSSARY.md` + the decision records at the repo root, `docs/decisions/` or an existing `docs/adr/`). This fits almost every repo; write it without asking.

Offer **multi-context** (a root `GLOSSARY-MAP.md` pointing to per-context `GLOSSARY.md` files) only when exploration found monorepo signals. Then confirm which layout they want.

### 3. Confirm and edit

Show the owner a draft of:

- The `## Agent skills` block to add to whichever of `CLAUDE.md` / `AGENTS.md` is being edited (see step 4 for selection rules)
- The contents of `docs/agents/issue-tracker.md`, `docs/agents/domain.md`, and `docs/agents/triage-labels.md` (the last only when Section B ran)

Let them edit before writing.

### 4. Write

**Pick the file to edit:**

- If `CLAUDE.md` exists, edit it.
- Else if `AGENTS.md` exists, edit it.
- If neither exists, ask the owner which one to create; don't pick for them.

Never create `AGENTS.md` when `CLAUDE.md` already exists (or vice versa); always edit the one that's already there. Pi reads either file and Claude Code reads only `CLAUDE.md`, so a repo with only `AGENTS.md` is the known gap below: keep `AGENTS.md` canonical and make `CLAUDE.md` a one-line import of it (`@AGENTS.md`).

If an `## Agent skills` block already exists in the chosen file, update its contents in-place rather than appending a duplicate. Don't overwrite hand edits to the surrounding sections.

The block:

```markdown
## Agent skills

### Issue tracker

[one-line summary of where issues are tracked]. See `docs/agents/issue-tracker.md`.

### Triage labels

[one-line summary of the label vocabulary]. See `docs/agents/triage-labels.md`.

### Domain docs

[one-line summary of layout: "single-context" or "multi-context"]. See `docs/agents/domain.md`.
```

Include the `### Triage labels` sub-block, and write `docs/agents/triage-labels.md`, only when Section B ran. When it didn't, both are omitted.

When Section B ran on GitHub or GitLab, create each configured label the tracker lacks (`gh label create` / `glab label create`).

Then write the docs files using the seed templates as a starting point:

- [issue-tracker-github.md](../../zen/references/tracker/issue-tracker-github.md): GitHub issue tracker
- [issue-tracker-gitlab.md](../../zen/references/tracker/issue-tracker-gitlab.md): GitLab issue tracker
- [issue-tracker-local.md](../../zen/references/tracker/issue-tracker-local.md): local-markdown issue tracker (in zen, write `.work/backlog/` where it says `.scratch/`, unless the repo already uses `.scratch/`)
- [triage-labels.md](../../zen/references/tracker/triage-labels.md): label mapping (only if Section B ran)
- [domain.md](../../zen/references/tracker/domain.md): domain doc consumer rules + layout

For "other" issue trackers, write `docs/agents/issue-tracker.md` from scratch using the owner's description.

### 5. Done

Tell the owner the setup is complete and which skills and playbooks will now read from these files. Mention they can edit `docs/agents/*.md` directly later; re-running this step is only necessary if they want to switch issue trackers or restart from scratch.

## When to reach for it

You invoke this by typing `/zen-setup`, which offers this step once (Matt's `/setup-matt-pocock-skills`); the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own. Matt's metadata marks it non-invokable on purpose, so no other skill can fire it for you.

Reach for it once per repo, before a mirror is first used. If triage ([triage](https://aihero.dev/skills-triage)), the spec ([to-spec](https://aihero.dev/skills-to-spec)), the plan steps ([to-tickets](https://aihero.dev/skills-to-tickets)) or wayfinding ([wayfinder](https://aihero.dev/skills-wayfinder)) start guessing where your issues go, or apply labels your tracker doesn't have, this repo has not been set up yet. You can run it in a repo halfway through a project. The step reads what is already there, so no earlier work is lost.

It writes into the repo you run it in:

| It writes | Where |
| --- | --- |
| `issue-tracker.md` | `docs/agents/` |
| `domain.md` | `docs/agents/` |
| `triage-labels.md` | `docs/agents/`, only when Section B ran |
| An `## Agent skills` block | whichever of `CLAUDE.md` or `AGENTS.md` already exists |

You commit all of it as markdown. There is no user-level or global mode. The config lives in the repo, so every repo gets its own copy. Invoking it with "link the skills to a custom issue tracker" works with anything you can connect to programmatically, with no changes to the skills.

## The three decisions

It starts each section with the recommended answer, and skips any question its exploration already answered. Most runs need only two confirmations.

| Decision | What it proposes | When it asks |
| --- | --- | --- |
| **Issue tracker** | the one matching your `git remote` | always, because this is the one real choice |
| **Triage labels** | keep the five canonical names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) | only if the repo triages incoming issues or the mirror carries plan steps |
| **Domain docs** | single-context: one `GLOSSARY.md` plus decision records at the root | only if it spots monorepo signals, and then it offers a multi-context `GLOSSARY-MAP.md` |

The tracker options:

| Option | Where issues live | Needs |
| --- | --- | --- |
| **GitHub** | the repo's GitHub Issues | the `gh` CLI |
| **GitLab** | the repo's GitLab Issues | the `glab` CLI |
| **Local markdown** | files under `.work/backlog/` (or `.scratch/<feature>/`) in this repo | nothing, not even a remote |
| **Other** | wherever you say | one paragraph from you describing the workflow |

The first three ship as templates and work out of the box. Local markdown is a full option, not a fallback. The step supports a solo project with no remote. One caveat: don't use local markdown if you use GitHub. They are alternatives, so pick one.

"Other" is a full option too. It is how Jira, Linear, Azure DevOps and Beads all work. You describe the workflow, the step records your prose in `docs/agents/issue-tracker.md`, and the downstream skills follow the prose. Users have already built this: a Jira-over-[MCP](https://www.aihero.dev/ai-coding-dictionary/mcp) variant, a Gitea CLI shaped like `gh`, a hand-built local dashboard.

## Common questions

**Do I have to use GitHub?**

No. GitHub, GitLab and local markdown all ship as ready-made templates, and anything else works through the "other" path. This is the most-repeated question, in roughly these words: *"hard locked to github"*, *"can I use GitLab / Jira"*, *"what about Azure DevOps"*. The answer is always the same: setup chooses the tracker, not the skill. And in zen no tracker is needed at all: `.work/` holds the work.

**Do I need to re-run it after updating the skills?**

The direct answer after Matt's v1.1 was yes. The step's own closing message is softer. It tells you to re-run only to switch trackers or start over. Both are defensible. The seed templates change between versions, so a `docs/agents/issue-tracker.md` from an older release can go out of date against the skills that now read it. If a downstream skill does something different from what the docs describe, re-run setup. It is cheap.

**It wrote to `AGENTS.md`, but I'm on Claude Code.**

This is a known gap, and still open. The file-selection rule is "edit `CLAUDE.md` if it exists, else `AGENTS.md`". It checks which file exists, not which [harness](https://www.aihero.dev/ai-coding-dictionary/harness) is running. In a repo with only an `AGENTS.md`, the step writes its `## Agent skills` block to a file Claude Code never reads; Pi reads either. Users have two workarounds: move the block to `CLAUDE.md` by hand, or keep `AGENTS.md` canonical and make `CLAUDE.md` a one-line import of it (`@AGENTS.md`). If neither file exists, the step asks you which to create instead of picking one. This has confused people who expected it to decide.

**It didn't create my triage labels.**

Matt's original didn't; this step now creates each configured label the tracker lacks when Section B ran (step 4). `docs/agents/triage-labels.md` itself is a *mapping*: it tells triage which strings in your tracker correspond to the five canonical roles. On a fresh GitHub repo the labels do not exist yet, and users have filed this as a bug more than once. Two consequences:

- If your tracker already uses the canonical names, the mapping is an identity table and there is nothing to configure. That is the intended common case, not a missing step.
- This step does not create wayfinding's `wayfinder:map` and `wayfinder:<type>` labels, and `gh issue create --label <missing>` fails instead of creating the label. Create them by hand before the first wayfinding run on a GitHub repo.

**Can I configure the other skills' behaviour here ([grilling](https://www.aihero.dev/ai-coding-dictionary/grilling) cadence, question format, tone)?**

No. It configures three things: tracker, labels, doc layout. Users have asked to make it the place for per-user preferences. The answer is that skills stay opinionated and take no per-user config. Preferences belong in your `AGENTS.md` or `CLAUDE.md` as plain instructions, which every skill already reads.

**Can I keep the config in `~/.claude` instead of committing it to every repo?**

Not today. A user who runs the skills across many repos has an open request for this, but no user-level mode exists. Every repo carries its own `docs/agents/`.

**Isn't it strange to have a skill that configures the other skills?**

One long-standing complaint says yes, in these words: *"having a skill to set up the other skill does not feel right to me: that means the LLM is configuring its own skills."* The trade-off is real. Without a setup step, every skill that touches issues would need its own copy of the tracker instructions. The output is markdown you can read and edit, and that limits the risk. You can read every file it wrote and change it by hand. Make day-to-day changes that way, not with another run.

## It's working if

- `docs/agents/issue-tracker.md` and `docs/agents/domain.md` exist, plus `triage-labels.md` if Section B ran.
- An `## Agent skills` section appears in the instruction file your harness reads, with a one-line summary pointing at each of those files.
- The tracker it proposed matches the remote you use, and the label strings match labels that exist in your tracker.
- Afterwards, the plan steps publish without asking you where issues live, and triage applies labels rather than inventing them.
- Nothing in the skill files themselves changed. If setup edited a `SKILL.md`, something went wrong.

## Where it fits

The tracker step (`setup-matt-pocock-skills`) is the **run-once setup** for the engineering flow's mirror, the precondition everything else assumes rather than a step in the chain or a generation. Its neighbours are its readers: the [Triage playbook](../../zen/playbooks/triage.md), which applies the label vocabulary written here; the spec and the plan steps ([goal template](../../zen/references/goal-template.md), [Multi-phase plan](../../zen/playbooks/multi-phase-plan.md)), which publish into the tracker named here; and the [Wayfinding playbook](../../zen/playbooks/wayfinding.md), which reads the "Wayfinding operations" section of the same tracker file to learn how to store maps and child [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket). The **domain-modeling** skill later fills in the domain-doc layout that setup records. It creates `GLOSSARY.md` and ADRs only when you resolve a term or decision, so a repo with no domain docs after setup is normal. For which skill to reach for next, **zen-help** ([ask-matt](https://aihero.dev/skills-ask-matt)) routes the whole set.
