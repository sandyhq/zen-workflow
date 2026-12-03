---
title: "Choose the right skill"
---

# Choose the right skill

Name your task and find the [skill](../learn/1-tasks-and-checks.md) or [playbook](../learn/8-the-layers.md) that fits. Most days you don't need this page: `/zen` picks the playbook, and the playbook calls the skills. Use it when you want one skill on its own, or want to know what `/zen` will reach for.

## How to read the map

The map below has two parts, both generated from the skills:

- **Skills by phase.** Every skill, sorted by the [phase](../learn/9-the-map.md) of a goal where you reach for it: understand, design, build, verify, review, ship. Find your phase, then read the Job column.
- **Routes from zen-help.** The situations that [`zen-help`](../reference/skills/zen-help.md), zen's router, knows, drawn from its `flows.md`. Some entries carry the upstream command names that file keeps, such as `/retro` or `/triage`. The Page column gives the zen skill or playbook each one resolves to. "none" means a runtime command, such as `/clear`, with no zen page.

Playbooks have no command of their own. You reach one through `/zen`, which matches your request to it.

## Worked examples

| You want to | Use | Why this one |
|---|---|---|
| know what your change to a parser could break outside the diff | [`blast-radius`](../reference/skills/blast-radius.md) (verify) | It looks beyond the diff and verifies the one fact the change is safe because of. [`interrogate`](../reference/skills/interrogate.md) attacks the diff itself. |
| fix a bug you can reproduce | `/zen`, which runs the [Bug fix](../reference/playbooks.md#bug-fix) playbook | It reproduces, binary-searches the cause, and lands the failing test before the fix. It calls [`tdd`](../reference/skills/tdd.md) when the test is cheap. |
| build a feature whose design isn't settled | [`grill`](../reference/skills/grill.md) first, then `/zen` | `grill` settles the open questions with you. `/zen` then runs the [Generation](../reference/playbooks.md#generation) playbook and sends one [proposal](../learn/2-promises-and-the-proposal.md). Work too big and unclear for one session goes to [Wayfinding](../reference/playbooks.md#wayfinding) first. |
| review a branch you built by hand | [`thermos`](../reference/skills/thermos.md) (review) | It runs the Standards and Spec axes on a model of another [model family](../learn/6-delegates-and-reviews.md) than the author's. |

Ask `zen-help` for advice when you want to choose the next step. For example, “Which playbook handles a failing import?” returns a recommendation and its source without starting the fix. “Fix the failing import” asks for work. `zen-help` passes that request to `zen` without a second opening. The handoff does not grant permission to edit or publish.

## Try it

```text
/zen-help I changed how tally counts words; what should I run before I open a pull request?
```

On Claude Code: type `/zen:zen-help`.
On Pi: type `/skill:zen-help`.

## The map

<!-- gen:map -->
### Skills by phase

Every skill that is not a principle, in the phase where you reach for it. The assignments live in `docs/reference/phases.json`, and `docs.mjs check` fails when a skill has none.

| Phase | Skill | Job |
|---|---|---|
| understand | [`atlas`](../reference/skills/atlas.md) | Browse stored maps or look up a topic by title |
| understand | [`bro`](../reference/skills/bro.md) | Restate the last reply in plain words |
| understand | [`how`](../reference/skills/how.md) | Explain how code works now, or where new code should live |
| understand | [`in-your-own-words`](../reference/skills/in-your-own-words.md) | Check that the agent understood your goal |
| understand | [`ketchup`](../reference/skills/ketchup.md) | Catch up on this chat since your last message |
| understand | [`ketchup-video`](../reference/skills/ketchup-video.md) | Catch up on this chat as a short video |
| understand | [`okf`](../reference/skills/okf.md) | Write or read an Open Knowledge Format bundle |
| understand | [`okf-backfill`](../reference/skills/okf-backfill.md) | Rebuild an OKF bundle from repository history |
| understand | [`okf-visualize`](../reference/skills/okf-visualize.md) | Render an OKF bundle as an interactive graph |
| understand | [`outline`](../reference/skills/outline.md) | Show parts, a process or alternatives as a numbered tree |
| understand | [`recall`](../reference/skills/recall.md) | Rebuild your recent context from your chat history |
| understand | [`reframe`](../reference/skills/reframe.md) | Learn the expert words for what you are building |
| understand | [`teach`](../reference/skills/teach.md) | Explain a change or subsystem plainly, or run a course |
| understand | [`to-questionnaire`](../reference/skills/to-questionnaire.md) | Write a questionnaire for someone else who holds the answer |
| understand | [`why`](../reference/skills/why.md) | Explain why code is shaped this way |
| understand | [`zen-help`](../reference/skills/zen-help.md) | Find the skill or playbook for a situation |
| design | [`architect`](../reference/skills/architect.md) | Settle types and module shape before code |
| design | [`arena`](../reference/skills/arena.md) | Get several attempts at one brief, merged into the best |
| design | [`domain-modeling`](../reference/skills/domain-modeling.md) | Sharpen the domain glossary and record decisions |
| design | [`figure-it-out`](../reference/skills/figure-it-out.md) | Design an auditable run for a large or cross-cutting change |
| design | [`grill`](../reference/skills/grill.md) | Be interviewed until the idea is sharp |
| design | [`sharpen`](../reference/skills/sharpen.md) | Rewrite a prompt deeper, not bigger |
| design | [`what-if`](../reference/skills/what-if.md) | Find an overlooked possibility and a way to test it |
| build | [`deslop`](../reference/skills/deslop.md) | Remove AI slop from code |
| build | [`note`](../reference/skills/note.md) | File a finding outside the goal as a backlog note |
| build | [`scaffold-exercises`](../reference/skills/scaffold-exercises.md) | Scaffold course exercise directories |
| build | [`show-me-your-work`](../reference/skills/show-me-your-work.md) | Keep a decision log during a long or unattended run |
| build | [`skill-grammar`](../reference/skills/skill-grammar.md) | Interview the author, create a skill, and try its checks |
| build | [`tdd`](../reference/skills/tdd.md) | Build or fix in red-green slices, test first |
| build | [`technical-writing`](../reference/skills/technical-writing.md) | Write docs, RFCs and commit messages to a standard |
| build | [`typescript-best-practices`](../reference/skills/typescript-best-practices.md) | Apply TypeScript rules while editing .ts and .tsx |
| build | [`unslop`](../reference/skills/unslop.md) | Cut AI tells from prose |
| build | [`wizard`](../reference/skills/wizard.md) | Walk a human through steps only they can do |
| build | [`zen`](../reference/skills/zen.md) | Run a task end to end under a playbook |
| build | [`zen-setup`](../reference/skills/zen-setup.md) | Pick a model for each role and set up the tracker mirror |
| verify | [`benchmark-checklist`](../reference/skills/benchmark-checklist.md) | Vet a performance number before you report it |
| verify | [`blast-radius`](../reference/skills/blast-radius.md) | Find what a change could break outside the diff |
| verify | [`correct`](../reference/skills/correct.md) | Turn a repeated mistake into a check that fails |
| verify | [`create-formal-verification-skill`](../reference/skills/create-formal-verification-skill.md) | Generate a skill that formally verifies a race or invariant |
| verify | [`create-verification-skill`](../reference/skills/create-verification-skill.md) | Generate a skill that drives your app the way a user does |
| verify | [`maintain-formal-verification-skill`](../reference/skills/maintain-formal-verification-skill.md) | Bring a formal verification back in line with the code |
| verify | [`maintain-verification-skill`](../reference/skills/maintain-verification-skill.md) | Bring a verification skill back in line with the app |
| verify | [`okf-validate`](../reference/skills/okf-validate.md) | Check an OKF bundle against the spec |
| verify | [`statechart`](../reference/skills/statechart.md) | Check a TLA+ model of a flow and draw its states |
| verify | [`swarm`](../reference/skills/swarm.md) | Fan out parallel workers and return one report |
| review | [`get-pr-comments`](../reference/skills/get-pr-comments.md) | Fetch the review comments of the active PR |
| review | [`interrogate`](../reference/skills/interrogate.md) | Have several models try to break the change |
| review | [`no-comments`](../reference/skills/no-comments.md) | Strip comments using a reviewer that did not write them |
| review | [`thermo-nuclear-code-quality-review`](../reference/skills/thermo-nuclear-code-quality-review.md) | Review a branch for abstraction quality and file size |
| review | [`thermo-nuclear-review`](../reference/skills/thermo-nuclear-review.md) | Audit a branch for bugs, security and breaking changes |
| review | [`thermos`](../reference/skills/thermos.md) | Run both thermo-nuclear reviews and merge their findings |
| ship | [`automate-me`](../reference/skills/automate-me.md) | Turn your working habits into a personal mode skill |
| ship | [`babysit`](../reference/skills/babysit.md) | Watch an open PR and drive it to mergeable |
| ship | [`fix-ci`](../reference/skills/fix-ci.md) | Find failing PR checks and fix them |
| ship | [`fix-merge-conflicts`](../reference/skills/fix-merge-conflicts.md) | Resolve a merge or rebase conflict and validate it |
| ship | [`make-pr-easy-to-review`](../reference/skills/make-pr-easy-to-review.md) | Clean up PR history and description for reviewers |
| ship | [`reflect`](../reference/skills/reflect.md) | Turn what a finished task taught into skill edits |
| ship | [`what-did-i-get-done`](../reference/skills/what-did-i-get-done.md) | Summarize your commits over a period |

### Routes from zen-help

Drawn from the headings and list items of [`plugins/zen/skills/zen-help/references/flows.md`](https://github.com/sandyhq/zen-workflow/blob/main/plugins/zen/skills/zen-help/references/flows.md). That file is prose, not data, so the chart shows its sections and the lead words of each entry, and the table links each entry to its page. Where the chart and the file differ, the file is right.

```mermaid
flowchart TD
  root(["Your situation"])
  s0["The main flow: idea → ship"]
  root --> s0
  s0e0["/grill"]
  s0 --> s0e0
  s0e1["Branch: can you settle every question in conversation?"]
  s0e0 --> s0e1
  s0e2["Branch: is this a multi-session build?"]
  s0e1 --> s0e2
  s0e3["/reflect"]
  s0e2 --> s0e3
  s1["On-ramps"]
  root --> s1
  s1e0["Bugs and requests piling up → Triage playbook (via /zen)"]
  s1 --> s1e0
  s1e1["Something's broken → Bug fix playbook (via /zen)"]
  s1 --> s1e1
  s1e2["A huge, foggy effort: a greenfield project or a huge feature build, too big for one session"]
  s1 --> s1e2
  s2["Codebase health"]
  root --> s2
  s2e0["Refactoring playbook (via /zen)"]
  s2 --> s2e0
  s3["Vocabulary underneath"]
  root --> s3
  s3e0["/domain-modeling"]
  s3 --> s3e0
  s3e1["/architect"]
  s3 --> s3e1
  s4["Standalone"]
  root --> s4
  s4e0["/grill me"]
  s4 --> s4e0
  s4e1["/grill"]
  s4 --> s4e1
  s4e2["Prototype playbook (via /zen)"]
  s4 --> s4e2
  s4e3["Investigation playbook (via /zen)"]
  s4 --> s4e3
  s4e4["/to-questionnaire"]
  s4 --> s4e4
  s4e5["/wizard"]
  s4 --> s4e5
  s4e6["/bro"]
  s4 --> s4e6
  s4e7["/teach"]
  s4 --> s4e7
  s4e8["Authoring a skill playbook (via /zen)"]
  s4 --> s4e8
  s4e9["/scaffold-exercises"]
  s4 --> s4e9
  s5["Precondition"]
  root --> s5
  s5e0["/zen-setup"]
  s5 --> s5e0
  s6["Phase boundaries"]
  root --> s6
  s6e0["Continue"]
  s6 --> s6e0
  s6e1["/clear"]
  s6 --> s6e1
  s6e2["Pause safely playbook (via /zen)"]
  s6 --> s6e2
  s6e3["Subagent"]
  s6 --> s6e3
  s6e4["/compact"]
  s6 --> s6e4
```

| Section | Entry | Page |
|---|---|---|
| The main flow: idea → ship | /grill | [skills/grill](../reference/skills/grill.md) |
| The main flow: idea → ship | Branch: can you settle every question in conversation? | [playbooks#prototype](../reference/playbooks.md#prototype) |
| The main flow: idea → ship | Branch: is this a multi-session build? | [playbooks#generation](../reference/playbooks.md#generation) |
| The main flow: idea → ship | /reflect | [skills/reflect](../reference/skills/reflect.md) |
| On-ramps | Bugs and requests piling up → Triage playbook (via /zen) | [playbooks#triage](../reference/playbooks.md#triage) |
| On-ramps | Something's broken → Bug fix playbook (via /zen) | [playbooks#bug-fix](../reference/playbooks.md#bug-fix) |
| On-ramps | A huge, foggy effort: a greenfield project or a huge feature build, too big for one session | [playbooks#wayfinding](../reference/playbooks.md#wayfinding) |
| Codebase health | Refactoring playbook (via /zen) | [playbooks#refactoring](../reference/playbooks.md#refactoring) |
| Vocabulary underneath | /domain-modeling | [skills/domain-modeling](../reference/skills/domain-modeling.md) |
| Vocabulary underneath | /architect | [skills/architect](../reference/skills/architect.md) |
| Standalone | /grill me | [skills/grill](../reference/skills/grill.md) |
| Standalone | /grill | none |
| Standalone | Prototype playbook (via /zen) | [playbooks#prototype](../reference/playbooks.md#prototype) |
| Standalone | Investigation playbook (via /zen) | [playbooks#investigation](../reference/playbooks.md#investigation) |
| Standalone | /to-questionnaire | [skills/to-questionnaire](../reference/skills/to-questionnaire.md) |
| Standalone | /wizard | [skills/wizard](../reference/skills/wizard.md) |
| Standalone | /bro | [skills/bro](../reference/skills/bro.md) |
| Standalone | /teach | [skills/teach](../reference/skills/teach.md) |
| Standalone | Authoring a skill playbook (via /zen) | [playbooks#authoring-a-skill](../reference/playbooks.md#authoring-a-skill) |
| Standalone | /scaffold-exercises | [skills/scaffold-exercises](../reference/skills/scaffold-exercises.md) |
| Precondition | /zen-setup | [skills/zen-setup](../reference/skills/zen-setup.md) |
| Phase boundaries | Continue | none |
| Phase boundaries | /clear | none |
| Phase boundaries | Pause safely playbook (via /zen) | [playbooks#pause-safely](../reference/playbooks.md#pause-safely) |
| Phase boundaries | Subagent | none |
| Phase boundaries | /compact | none |
<!-- /gen:map -->
