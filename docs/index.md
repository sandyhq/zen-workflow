---
title: zen
---

# zen

zen is a set of agent skills for [Claude Code](./quickstart/claude-code.md) and [Pi](./quickstart/pi.md). It changes what "done" means and who decides what.

## Three claims

1. **Done means a check passed on a clean checkout, not that it builds.** Every goal lists promises, and each promise names the command that verifies it. A run that cannot show the command's output is not finished.
2. **You say yes twice per goal: to the proposal, and to the result.** Everything between the two yeses runs without you. The state lives in git, so any session, on any machine, picks the work up where it stopped.
3. **Another model family reviews the work, and instructions get a cold trial against an answer key.** A reviewer from a different family finds what the author's family cannot see. A fresh agent that reads only the instructions must answer a key of questions before they ship.

## The lifecycle

```mermaid
flowchart LR
  idea([idea]) --> frame[frame]
  frame --> proposal["proposal<br/>you say yes"]
  proposal --> build[build]
  build --> check{check}
  check -- fails --> build
  check -- passes --> review[review]
  review --> result["result<br/>you say yes"]
  result --> close([close])
```

Frame turns an idea into promises with checks. You read the proposal and say yes. The agent builds until each check passes, another model family reviews, and you say yes to the result. Close records what happened.

## Start here

Pick the runtime you use:

- [Quick start for Pi](./quickstart/pi.md)
- [Quick start for Claude Code](./quickstart/claude-code.md)

Then read the [Learn path](./learn/1-tasks-and-checks.md) in order.
