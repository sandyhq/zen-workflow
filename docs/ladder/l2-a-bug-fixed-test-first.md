---
title: "L2 A bug fixed test-first"
---

# L2 A bug fixed test-first

**Needs:** [Learn 1](../learn/1-tasks-and-checks.md) to [Learn 3](../learn/3-the-generation.md), and [Learn 8](../learn/8-the-layers.md) for playbooks.

## What you learn

- A bug fix is not [planned work](../learn/3-the-generation.md): it has no proposal. The agent reproduces the bug, then fixes it.
- The [Bug fix playbook](../reference/playbooks.md) puts the failing test in git before the fix. The [`tdd`](../reference/skills/tdd.md) skill holds the rules for a test worth keeping.
- A test that never failed shows nothing. You watch this one fail first.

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

tally has a known bug, and the handed-out tests don't mention it, so they pass. Confirm the bug yourself:

```bash
printf 'a well-known fact\n' > /tmp/wk.txt
node tally.mjs /tmp/wk.txt    # prints "1 known", "1 well" and "total 4"; it should be one word, "total 3"
```

The failing test is not in the handed-out state, on purpose. Writing it is the exercise.

## Try it

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.
On Pi: put `skill:` after the slash, for example `/skill:zen`.

```text
/zen Bug: tally counts "well-known" as two words, so "a well-known fact" has a total of 4. Fix it test-first: commit a failing test first, show it failing, then fix it and show it passing.
```

## What you should see

1. **No proposal.** The agent starts at once. It reproduces the bug with the command above.
2. **A red test first.** It adds a test to `tally.test.mjs`, runs `node --test`, and shows the failure (`1 known` where `1 well-known` is expected).
3. **The fix.** It changes the word pattern in `splitWords`, so a hyphen between letters stays inside the word. A lone `-` or `--` must still not become a word.
4. **Order in git.** Confirm the test came before the fix:

   ```bash
   git log --reverse --format='%h %s' --name-only
   ```

   The commit that adds the test should come before the commit that changes `tally.mjs`. The check below does not test this order. You read it.
5. **A reply** that names the root cause (the pattern cuts at every hyphen) and quotes the failing and passing output.

## Check

```bash
bash "$ZEN"/docs/sample/exercises/l2/check.sh
```

It passes when `a well-known fact` counts `well-known` once with a total of 3, `a - b -- c` has a total of 3, `tally.test.mjs` mentions `well-known`, and `node --test` passes. On the sample as handed out it fails, because `well-known` is two words.

Next: [L3 A full generation](./l3-a-full-generation.md).
