---
name: wizard
description: Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. Don't invoke this for steps the agent can perform itself.
---

# Wizard

`wizard` generates an interactive bash script that walks a human, step by step, through a manual procedure: wiring up third-party services, running a one-off migration, moving a project from state A to state B.

A **wizard** is a bash script that walks a human, step by step, through a manual procedure that's tedious to do by hand and tedious to re-explain to an AI every time. It opens each URL, says exactly what to click and copy, captures the values, writes them where they belong (`.env`, GitHub secrets), confirms at every stage, and shows how many stages are left. It might configure third-party services, run a one-off migration, or move the project from one state to another.

The delightful UX is already solved by [template.sh](references/template.sh): stage-by-stage progress, confirmation gates, cross-platform URL opening (including WSL), hidden secret entry, idempotent `.env` upserts, `gh secret`/`gh variable` writes, and a closing summary. **Your job is only to scope the procedure and author its stages.** The library above the `STAGES` marker is identical in every wizard; that consistency is the point: never hand-edit it.

A wizard is ephemeral by default: built for one run, saved to a scratch or `scripts/` path, deleted when the job's done. Commit it only when the owner wants a repeatable setup path that should live in the repo.

The [agent](https://www.aihero.dev/ai-coding-dictionary/agent) writes the script; it never runs it. The owner does, on their own machine. A wizard is a program, not a list of instructions. The script runs each step in order and keeps the values the owner enters. The owner's part is to click, paste, and press Enter.

## Where it fits in zen's workflow

Wizard is a standalone, not a chain step: the trigger is a manual procedure showing up, which can happen at any point (before a generation starts, mid-build, or long after ship). It sits at the line where automation stops and a human has to click.

- **Steps only a human can do.** When a [generation](../zen/playbooks/generation.md) build or a [shipping](../zen/playbooks/shipping.md) run hits a step the owner has to take (a key the agent can't mint, a dashboard it can't click, account setup, a manual cutover), write a wizard instead of writing the instructions into the chat, where they scroll away. Before, an agent that hit a credentials wall mid-build dumped six numbered steps into the chat for the owner to follow by hand. Now it writes a wizard.
- **Nothing waits on the owner mid-build.** Don't stop the build to ask the owner to run it. Finish what the agent can do, put the wizard's path in the result with what it covers, and let the owner run it when they're ready. Per [principle-never-block-on-the-human](../principle-never-block-on-the-human/SKILL.md), the work that doesn't need the credentials keeps going.
- **When a build lands a feature that needs credentials or a manual cutover**, a wizard covers the steps only a human can do (it also pairs with [implement](https://aihero.dev/skills-implement), which in zen is the build step of Generation). List it in the generation's receipts and where-it-stands notes so the owner sees what is left for them.
- **As a discovery tool.** Scoping finds the hidden prerequisites of a task, like the three API keys you hadn't thought about, before you commit to the work. A common sequence is [grill](../grill/SKILL.md), then the proposal in [Generation](../zen/playbooks/generation.md), then a wizard, and that sequence is fine.
- **Nearest neighbour is [zen-setup](../zen-setup/SKILL.md)** (Matt's [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills)). Its nearest neighbour is that skill, because both exist to get a repo into a working state. zen-setup configures zen, and wizard generates a setup path for everything else. When you're unsure which skill fits the moment, [ask-matt](https://aihero.dev/skills-ask-matt) routes you, which in zen is [zen-help](../zen-help/SKILL.md).

## When to reach for it

The owner can type `/wizard`, and the agent can also reach for it on its own. When it hits a step the owner has to take (a key it can't mint, a dashboard it can't click), it builds a wizard instead of writing the instructions into the chat, where they scroll away.

Reach for it when the next thing blocking the work is a trip through a dashboard:

| Situation | What the wizard does |
| --- | --- |
| A new dev needs six services configured before the app boots | Opens each dashboard in order, captures the keys, writes them to `.env` and CI |
| A one-off migration needs switches flipped in a specific order | Sequences the irreversible steps behind confirmation gates |
| A project has to move from state A to state B once | Walks the transition and reports what it could not do |
| You are about to write those steps into a README | Writes an executable version instead, which fails visibly when a step goes stale |

Don't reach for it to *decide* what to build; for that, [grill-with-docs](https://aihero.dev/skills-grill-with-docs) and [to-spec](https://aihero.dev/skills-to-spec) are the tools (in zen, [grill](../grill/SKILL.md) and the proposal in [Generation](../zen/playbooks/generation.md)).

## Prerequisites

None to generate one. The wizard it writes runs on bash, and uses `gh` when a stage sets a GitHub secret or variable. If `gh` is missing or not authenticated, the run does not fail. That stage shows a warning, and the closing summary tells the owner what to set by hand.

## Process

### 1. Scope the procedure

The [skill](https://www.aihero.dev/ai-coding-dictionary/skill) scopes the procedure before it writes any script. Work out every manual step the owner must take and every value that gets captured along the way. Read the repo first, don't ask cold:

- For setup (each `secrets.*` / `vars.*` reference is a value the wizard has to produce): `.env`, `.env.example`, `.env.*`, `README`, `docker-compose*`, framework config, and `.github/workflows/*` (every `secrets.*` / `vars.*` reference is a value the wizard must produce).
- For a migration or transition: the current state, the target state, and the irreversible actions between them.

Then show the owner the ordered list of stages and the values each produces, and confirm: they may add, drop, or reorder. Ask once, in the generation's proposal when there is one, not mid-build.

**Done when:** every stage is named in order, and for each captured value you know (a) where the owner gets it, (b) where it's written (`.env`, a GitHub secret, both, or nowhere; some stages are pure actions), and (c) whether it's secret (hidden entry) or public.

For each captured value, scoping decides where it goes:

| Destination | When |
| --- | --- |
| `.env` only | Local dev needs it, CI doesn't |
| GitHub secret | CI reads it, and it's sensitive |
| GitHub variable | CI reads it, and it's public |
| Both `.env` and a secret | Local dev and CI both need it |
| Nowhere | The stage is a pure action: a switch flipped, a plan upgraded |

A **stage** is one focused task on one screen. The script clears the terminal between stages, so a stage that overflows the screen loses the part that scrolled away. You author stages in dependency order and set `TOTAL_STAGES`, which drives the progress display.

### 2. Map each stage's journey

For each stage, write the precise path a human follows: which URL to open, what to do there, where a value is shown, which variable it fills: e.g. "Dashboard → Developers → API keys → Reveal test key → copy". Where you don't actually know the current UI or the exact command, say so and ask the owner or check the docs: never invent steps that may not exist. Where it doesn't know the current UI, it asks you or checks the docs rather than inventing clicks.

**Done when:** every stage traces to concrete instructions a stranger could follow.

### 3. Author the wizard

Copy `references/template.sh` to the target path. Replace the example stage with one `stage` per step, in dependency order. Use the library helpers: `stage`, `say`/`step`, `open_url`, `ask`/`ask_secret`, `write_env`, `set_secret`/`set_var`, `pause`/`confirm`. Set `TOTAL_STAGES` to the number of stages you wrote.

Hold the bar the template sets: open the URL before asking for its value, use `ask_secret` for anything secret, `write_env` every persisted value, `set_secret` only the values CI actually needs, and `confirm` before any irreversible action. Each `stage` clears the screen so only the current step is visible: keep a stage to one focused task so nothing the owner needs scrolls away. Don't touch the library above the marker.

The template ships the whole experience: progress with time remaining, confirmation gates, cross-platform URL opening including WSL, hidden entry for secrets, idempotent `.env` upserts, `gh secret` / `gh variable` writes, and a closing summary of everything it had to skip. Everything above the `STAGES` marker is a fixed library, identical in every wizard and never hand-edited. Because the library never changes, every wizard behaves the same way. The only work per wizard is to scope the procedure and author its stages.

### 4. Verify and hand off

- `bash -n <script>`; run `shellcheck` if available.
- `chmod +x <script>`.
- Don't run it end-to-end yourself: it opens browsers and blocks on human input. Trace it statically instead: every value from step 1 is captured and lands where step 1 said, and every `set_secret` name exactly matches a `secrets.*` reference in CI. The agent that writes a wizard never runs it end to end; the first run is the owner's, and that run is the test.
- Tell the owner how to run it. If it's a repeatable setup path, commit it and link it from the README so the next person runs the script instead of asking an AI.

## Ephemeral by default

| What you have | What to do with the script |
| --- | --- |
| A one-off migration, a personal setup, a transition you'll never repeat | Save it to a scratch or `scripts/` path, run it, delete it |
| A setup path the next person on the repo will also need | Commit it and link it from the README, so they run the script instead of re-asking an agent |

## Common questions

**Do my API keys end up in the model's context?**

No. The agent writes a script; it doesn't run it. The owner runs the script, and it captures the key with hidden terminal entry and writes it straight to `.env` or `gh secret`. The wizard is a CLI, and the model is not connected to it. This holds only for values the wizard captures at runtime. If the owner pastes a key into the chat while scoping the procedure, it's in the [context](https://www.aihero.dev/ai-coding-dictionary/context) like any other pasted text.

**Can I go back and fix a value I mistyped?**

Not mid-run. There is no back button. The stages run forward, and a wrong answer on stage 3 means Ctrl-C and re-run. Re-running is cheap, because any value already written to `.env` is offered back as a default, so you press Enter through the stages you got right and retype only the wrong one. Users asked for this in launch week, and it is still open: "loved it! One thing though, is there a way to go back and correct what you've entered?"

**Does it know what I've already set up?**

Partly, and less than the launch reactions assumed. It reads the repo before it asks (your `.env` files, `docker-compose`, framework config, the `secrets.*` references in CI), so it scopes to values that are missing rather than starting from zero the way a README does. What it doesn't do is check the third-party service. If a key exists in your `.env` the wizard offers it back and Enter keeps it; if you already created the Stripe account but never saved the key, the wizard still sends you to the dashboard for it.

**Where does it sit in the workflow, after grilling and the spec?**

Nowhere in particular. The common guess is `/grill-with-docs → /to-spec → /wizard` (in zen, `/grill` → the proposal → `/wizard`), and that sequence is fine, but the trigger is a manual procedure showing up, which can happen at any point: before you start, mid-build, or long after ship. It also works as a discovery tool. See [Where it fits in zen's workflow](#where-it-fits-in-zens-workflow) above.

**Does it work outside Claude Code?**

The script does. It's plain bash, and it runs the same whatever [harness](https://www.aihero.dev/ai-coding-dictionary/harness) generated it. The skill itself is model-invoked, so it's listed everywhere: type `/wizard` or just describe the setup you're stuck on. Matt's upstream notes that Claude's desktop and web apps drop *user-invoked* skills from the model's listing and report them as not installed ([#693](https://github.com/mattpocock/skills/issues/693)); being model-invoked keeps wizard clear of that.

**Didn't this used to be user-invoked?**

It did. It's now model-invoked, so the agent reaches for it unprompted when it hits a step the owner has to take. Nothing the owner could do before stopped working. Model invocation lets the agent call the skill as well as the owner, so `/wizard` behaves as it did. The change fixes one failure: see the credentials wall above.

**It used to be in `in-progress/`. Where is it now?**

`engineering/`, as of v1.2. It graduated out of the beta bucket and now ships in the plugin, so it arrives with the rest of the promoted set rather than needing an individual install. Its behaviour didn't change on graduation.

## It's working if

- The owner is shown an ordered list of stages, and the values each one produces, and asked to confirm, before any script exists.
- Every URL is opened before the value from that page is asked for. The owner is never asked to paste something they haven't been sent to fetch.
- Secrets are typed blind. Nothing sensitive echoes into the scrollback.
- Each stage fits one screen. Nothing the owner still needs has scrolled away.
- Ctrl-C and re-run picks up where the owner left off, offering the values already saved as defaults.
- The final screen lists what it wrote, and separately lists what it couldn't do and the owner has to finish by hand.
