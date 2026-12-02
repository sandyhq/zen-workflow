---
title: "Fix a run that went wrong"
---

# Fix a run that went wrong

Find your symptom in the table, then follow the fix. Most fixes start from the same fact: a [generation](../learn/3-the-generation.md)'s state is committed in its [goal file](../learn/4-where-state-lives.md), so a fresh session can read where the work stands from git.

The first command for almost every row:

```bash
node <plugin>/skills/zen/scripts/generation.mjs status
```

`<plugin>` is zen's plugin folder, the one that holds `skills/`.

On Claude Code: `~/.claude/plugins/cache/zen/zen/<version>`.
On Pi: the folder `pi list` prints for zen, plus `/plugins/zen`.

You rarely type it: `/zen` runs this command itself when you start a session on the branch.

It reads `.work/goal.md` at `HEAD` and prints a `next:` line, and it reports each [check](../learn/1-tasks-and-checks.md) that changed since your last [yes](../learn/2-promises-and-the-proposal.md). It never runs the checks.

## Symptom, cause, fix

| Symptom | Cause | Fix |
|---|---|---|
| The session died mid-build, or its context ran out | The work in your head is gone; the committed state is not | Start a fresh session and run `/zen`. The [Session pickup](../reference/playbooks.md#session-pickup) playbook reads `status`, the last `.work/evidence.md` and the trail, and resumes at `next:` without redoing finished work. |
| You have to stop now and resume later | No checkpoint yet | Ask for a pause. [Pause safely](../reference/playbooks.md#pause-safely) commits a `wip:` commit and writes a resume note. When the work moves to another runtime, directory or person, ask zen for a handoff. |
| A check passes in your checkout but fails in `generation.mjs check` | `check` runs every [promise](../learn/2-promises-and-the-proposal.md)'s check on a clean checkout of `HEAD`. The check depends on an uncommitted, untracked or ignored file | Commit what the check needs, or make the check build it. The promise returns to the build step until `check` exits 0. |
| A check passed before any work was done | It shows nothing, unless it guards behavior the goal must keep | Rewrite the check so it fails now, or say in the promise that it guards kept behavior. A changed check after the yes needs a `yes to the change` [receipt](../learn/2-promises-and-the-proposal.md). |
| A step fails again after the first fix | The [worker](../learn/6-delegates-and-reviews.md) can't see its own failure | Climb the ladder in [Generation](../reference/playbooks.md#generation) step 4: first a check the worker runs on its own work, then more reasoning effort, then a model of another family. Record the rung and the count of fix attempts in `## Where it stands`. |
| Two fixes failed the same gate | They share a wrong premise | Write the premise down and test it before the next fix, per the Attack the Premise [principle](../reference/principles.md). |
| A worker edited files outside its [plan step](../learn/5-the-plan-as-a-task-graph.md) | A worker writes only the files its step names; it reports other changes as text | Don't merge those edits. Review the diff, revert the extra files on the worker's branch, and give a fix round to a fresh worker with the original brief and your new directive. See the roles table in [Learn 6](../learn/6-delegates-and-reviews.md). |
| An agent describes the working tree and `git status` disagrees | An abandoned agent is still running. "Completed" in the agent list means its completion was notified, not that it exited | Stop it explicitly and confirm it stopped before you start another. |
| The review is blocked: `BLOCKED: independent review` | No model of another [model family](../learn/6-delegates-and-reviews.md) than the author's can run | Make one available: add it with [`zen-setup`](../reference/skills/zen-setup.md), or on Pi a `pi models:` line. Then run [`thermos`](../reference/skills/thermos.md). Your own read, passing tests or CI never stand in. See [Models and cost](./models-and-cost.md). |
| A promise must change after you said yes | Scope moved | Change it in the goal file and record your `yes to the change` before the result. `status` lists the checks that changed. |
| `status` says the result is stale | A file outside `.work/` changed after your yes to the [result](../learn/7-result-and-close.md) | The result goes out again for a new yes. Files under `lineage/` are the exception. |
| You want to stop or cut scope | | [Stop early](../reference/playbooks.md#generation): continue, close early with the deferred promises named, or abort. |
| The base moved under the branch | Another generation merged first | Run [Merge generations](../reference/playbooks.md#merge-generations), then `check` again before the result. |
| Old worktrees fill the disk | Workers' trees were never removed | Run [Worktree cleanup](../reference/playbooks.md#worktree-cleanup). Its `worktree-audit.mjs` sorts each tree; trees with uncommitted, untracked or ignored files wait for your decision. |
| You want changes after the close | `goal.md` was removed by the close | Ask to reopen. zen restores `.work/goal.md` and `.work/checks/` from the commit before the close and goes back to the build step. |
| A project playbook stops applying after a zen upgrade | It quotes step text the new version rewrote | Run `node <plugin>/skills/zen/scripts/check-playbooks.mjs` and fix each line it prints. See [Customize zen](./customize-zen.md). |
| Agents keep making the same mistake | A rule lives only in prose | Run [`correct`](../reference/skills/correct.md). It fixes the mistake at the highest level that works: architecture, types, a lint, a test, and docs last. |

A finding that is real but outside the goal is not a failure of the run. File it with [`note`](../reference/skills/note.md) and keep the goal its own size.

## Try it

```text
/zen where does this generation stand? Read status and tell me the next step, without running anything.
```

On Claude Code: type `/zen:zen` in place of `/zen`.
On Pi: type `/skill:zen` in place of `/zen`.
