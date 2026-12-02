---
title: "L5 Your own skill"
---

# L5 Your own skill

**Needs:** [Learn 1](../learn/1-tasks-and-checks.md) to [Learn 8](../learn/8-the-layers.md).

## What you learn

- Fix a repeated mistake at the highest level that works: structure first, then types, a lint, a test, and docs last. [`correct`](../reference/skills/correct.md) does it in that order.
- Whatever only judgment can follow goes in a [skill](../learn/1-tasks-and-checks.md): a folder with a `SKILL.md` whose `description` tells the agent when to load it.
- A [principle](../learn/8-the-layers.md) is a skill that sets `disable-model-invocation: true`. The model never loads it on its own; other skills cite it by path.

## Setup

Copy the sample out of the zen checkout into a new, empty folder of its own, so the exercise never touches zen. Each step runs only if the one before it worked:

```bash setup
ZEN=~/path/to/zen    # your clone of https://github.com/sandyhq/zen-workflow
cd "$(mktemp -d)" && pwd &&
cp "$ZEN"/docs/sample/{package.json,tally.mjs,tally.test.mjs} . &&
git init -q && git add -A && git commit -qm "tally as handed out" &&
node --test          # 6 tests pass
```

Start your agent in the folder the setup printed: `claude` or `pi`. The exercise folder (`exercises/`) stays in the zen checkout, so the agent can't read the solution.

## Try it

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.
On Pi: put `skill:` after the slash, for example `/skill:zen`.

```text
/correct Agents keep making the same three mistakes when they change tally: they add a dependency, they change the text output without being asked, and they say "done" without running node --test. Make each one impossible at the highest level that works. Put the rules that only judgment can follow in a skill at skills/tally-rules/SKILL.md.
```

To capture how you work instead of this repo's rules, run [`automate-me`](../reference/skills/automate-me.md) (`/automate-me`). It writes a `<your-handle>-mode` skill. Move that folder to `skills/` before you run the check.

## What you should see

- **A reply per mistake** with the level the agent chose and why a higher one failed. "No dependency" can be a test that reads `package.json`. "Text output unchanged" can be a test on the real command. "Run the tests" cannot fail by itself, so it belongs in the skill.
- **A new test** that fails on a real past mistake, which the agent shows.
- **`skills/tally-rules/SKILL.md`** with frontmatter like this, and a short body of rules:

  ```yaml
  ---
  name: tally-rules
  description: "Rules for changing tally, the word-count CLI in this repo. Use when you edit tally.mjs, its tests, or the format of its output."
  ---
  ```

For a principle, name the folder `skills/principle-<slug>/` and set `disable-model-invocation: true`. The check then expects Pi to hide it.

## Check

```bash
bash "$ZEN"/docs/sample/exercises/l5/check.sh
```

The check runs `pi -p --mode json -ne -ns --skill skills` and reads which skills Pi lists. It passes when every `skills/<name>/SKILL.md` has a `name` equal to its folder and a `description` of at least 20 characters, and Pi lists it (or, for a principle, does not). The Pi listing needs `pi` on your PATH, even if you work in Claude Code, and a Pi login that may use `anthropic/claude-haiku-5-5`; change the model in `check.sh` if yours may not. Without `pi`, the check tests the frontmatter only and prints that it skipped the Pi listing. It fails if Pi prints no system message. It fails on the sample as handed out, because there is no `skills/` folder.

It cannot judge whether the rules are good. Test that the way [Learn 6](../learn/6-delegates-and-reviews.md) describes a [cold trial](../learn/6-delegates-and-reviews.md): ask a fresh agent to change tally, and see whether it follows the skill. A fresh agent does not find `skills/` by itself, so load it first, in the tally folder:

- Pi: `pi --skill skills`.
- Claude Code: it reads project skills from `.claude/skills`, so link the folder once with `mkdir -p .claude && ln -s ../skills .claude/skills`, then start `claude`.

To publish a skill in zen itself, read [contribute a skill](../guides/contribute-a-skill.md).
