---
title: "2. Promises and the proposal"
introduces: [promise, owner, proposal, yes, receipt]
uses: [task, check]
previews: [/zen]
---

# 2. Promises and the proposal

Some [tasks](./1-tasks-and-checks.md) leave a decision open that you would want to make yourself. For those, zen asks you once, before it edits anything, and once more at the end. This page covers the first ask.

## Promises

A **promise** is a numbered result in the goal's "Done when" list. It ends in its [check](./1-tasks-and-checks.md), or in `owner:` when only you can judge it. Say you ask for a `--json` flag in tally:

```markdown
## Done when

1. node tally.mjs --json <file> prints the same counts as JSON — check: `node --test`
2. The JSON shape is easy to read in a script — owner: reads one output
```

The rules that make promises useful:

- One promise per outcome you would judge on its own. Two promises with the same check are one.
- Each check fails before the work starts. zen runs it at framing and notes that it fails.
- A check that only counts headings, rows or lines passes on an empty document. zen calls it a shape check and leaves the content to an `owner:` promise.

## The owner

The **owner** is you: the person who states the intent, answers the proposal and the result, and merges. The agent never merges.

## The proposal

The **proposal** is one message, sent before any edit. It holds:

1. One concrete consequence of a yes: a command and its output, a diff, or a page you will see when the work is done.
2. The goal, in your words.
3. The promises, each with its check.
4. What stays out ("Not doing").
5. The plan.
6. What the agent is unsure of, asked in the same message, with its recommendation.

It ends with a question and stops. Before it writes the proposal, the agent reads the code, the log and the docs, and asks only what they leave open. When many decisions are open, [`grill`](/reference/skills/grill) asks them in rounds first.

## Yes

A **yes** is your answer that accepts a proposal, a change of promises, or a result. "Looks good" and "go ahead" count. You can also answer with changes; the agent revises and asks again.

You say yes twice per goal: to the proposal, and to the [result](./7-result-and-close.md). If a promise is added, dropped, or gets a different check after your first yes, the agent needs one more yes, to that change.

## Receipts

A **receipt** is your yes, quoted in the goal's record with the commit it answered. zen commits it on the branch, so the record survives the chat. This is the receipt from the goal that built this site:

```text
- yes to the proposal at 8dd3975: owner, 2026-12-02: "Yes, build it"
```

The sha points at the commit that held the proposal you answered. Anyone can check out `8dd3975` and read exactly what you agreed to.

```mermaid
sequenceDiagram
  participant You as owner
  participant Agent
  You->>Agent: add --json to tally
  Agent->>Agent: read code, log, docs
  Agent->>You: proposal: promises with checks, plan, one question
  You->>Agent: yes
  Agent->>Agent: commit the receipt, then build
```

## Try it

```text
/zen add a --json flag to tally
```

On Claude Code: put the plugin name in front, as in `/zen:zen` or `/zen:how`.

On Pi: type `/skill:zen` in place of `/zen`.

[Page 8](./8-the-layers.md) shows what `/zen` does with the request.

Read the proposal before you answer. Does each promise end in a check or `owner:`? Would each check fail today? Answer with "yes", or with the change you want.
