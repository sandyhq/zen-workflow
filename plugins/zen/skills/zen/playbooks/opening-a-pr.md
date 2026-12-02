### Opening a PR

Invoked at the end of every other playbook.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run `/deslop` over the diff before commit. Before you commit, merge, or deploy from a worktree, list the live agents and stop every one that holds it, including grandchildren you never launched. Confirm each stop, then run `git status` and read the tree you are about to ship.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`. Keep secrets, keys, env values, emails and source code out of a PR or issue body; include only generic system information and error messages.

Fill the body from the `pr` template of Matt Pocock's skills, in zen's headings. Matt's three sections map onto them: the **Summary** goes under `## What changed`, the **Evidence** under `## Verification`, and **Merge Danger** under `## Blast Radius`. The 40-line limit holds, so the visual counts against it. Use this template for writing the PR body:

```markdown
## Why

<the goal in one or two lines>

## What changed

<diagram, diff-sketch, or tree>

## Scope

## Tradeoffs

## Blast Radius

**Door:** <one-way or two-way>

<optional: description>

**Blast Radius:** <one-word description>

<optional: potential ramifications of merge>

## Verification

- **Before:** <screenshot/output/failing test run>
  **After:** <screenshot/output/passing test run>
```

#### Sections

Skip all preambles and keep prose brief. Use the user's domain language from the repository's glossary (`GLOSSARY.md` where the repo keeps one, otherwise where [layout](../references/layout.md) says).

**What changed.** Pick the smallest view that makes the key point clear: pseudocode, a call tree, a component tree, a file tree, a Mermaid diagram, or a `diff` shaped to the topic. The [menu of views](../references/opening-a-pr/summary-views.md) holds each with its example. Place each visual next to the short text it supports. Keep only the calls, files, props, states, and boundaries needed to answer the reviewer's current question. You may use one of these, you may use several, it is unlikely you will use all of them. Use your judgement and don't overwhelm the reader.

**Verification.** Concrete evidence that the change works. Show a before and after. Screenshots are S-tier, when the environment is set up for it and the change is visual. Execution-based evidence is A-tier: test results, console output. Show the exact test that now fails and passes, using pseudocode. For a change with no UI (a migration, a background job, a refactor) leave the screenshot out; "tests are green" on its own is a claim, not a before and after.

**Blast Radius.** Describe whether it's a one-way or two-way door. You can walk back through two-way doors, but not one-way doors. A PR that is cheap to roll back is lower risk. Changes that involve destructive actions or hard-to-reverse decisions are one-way doors. The blast radius is the potential impact or scope of the changes introduced by this PR. Consider all possibilities. Examples are layout shift, breakages for consumers, mobile responsiveness, etc. The agent that wrote the change is the one grading it, so a reviewer checks this line most carefully.

The credit for the view menu is in [CREDITS.md](../references/opening-a-pr/CREDITS.md). The [guide to the PR body](../references/opening-a-pr/pr-body-guide.md) says when the format helps, what it does not do, and answers common questions.

Stack follow-ups by base branch. Open PRs ready, through the run's PR tool with `draft: false`. Without one, use `gh pr create` without `--draft`, or `origin pr create --status open` when Origin's CLI resolves the repository. Opening a PR does not start a babysit.
