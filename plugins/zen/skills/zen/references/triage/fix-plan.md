
# Triage fix plan

The investigation lane of [Triage](../../playbooks/triage.md): it ends in a backlog note in `.work/backlog/` (a tracker issue mirrors it), and fixes nothing. To fix the bug now, run [Bug fix](../../playbooks/bug-fix.md); the RED-GREEN cycles below are the **tdd** skill's cadence.

Investigate a reported problem, find its root cause, and write a backlog note (and a GitHub issue when the repo mirrors its backlog to a tracker) with a TDD fix plan. This is a mostly hands-off workflow - minimize questions to the owner.

## Process

### 1. Capture the problem

Get a brief description of the issue from the owner. If he hasn't provided one, ask ONE question: "What's the problem you're seeing?"

Do NOT ask follow-up questions yet. Start investigating immediately.

### 2. Explore and diagnose

Use the Agent tool (a read-only `zen-agent` subagent_type, per zen's Subagents section; Pi has no Explore type) to deeply investigate the codebase.

- **Where** the bug manifests (entry points, UI, API responses)
- **What** code path is involved (trace the flow)
- **Why** it fails (the root cause, not just the symptom)
- **What** other code it touches (similar patterns, tests, modules it imports or that import it)

Look at:
- Source files on the code path and their dependencies
- Existing tests (what's tested, what's missing)
- Recent changes to affected files (`git log` on those files)
- Error handling in the code path
- Similar patterns elsewhere in the codebase that work correctly

### 3. Identify the fix approach

Based on your investigation, determine:

- The minimal change needed to fix the root cause
- Which modules/interfaces are affected
- What behaviors need to be verified via tests
- Whether this is a regression, missing feature, or design flaw

### 4. Design TDD fix plan

Create a concrete, ordered list of RED-GREEN cycles. Each cycle is one vertical slice:

- **RED**: Describe a specific test that captures the broken/missing behavior
- **GREEN**: Describe the minimal code change to make that test pass

Rules:
- Tests verify behavior through public interfaces, not implementation details
- One test at a time, vertical slices (NOT all tests first, then all code)
- Each test should survive internal refactors
- Include a final refactor step when the green steps leave code to restructure
- **Durability**: Only suggest fixes that would survive radical codebase changes. Describe behaviors and contracts, not internal structure. Tests assert on observable outcomes (API responses, UI state, user-visible effects), not internal state. A good suggestion reads like a spec; a bad one reads like a diff.

### 5. Write the note and the issue

Write the template below as the body of `.work/backlog/<slug>.md` (title and `Kind: task` line per the **note** skill) and commit it, then hand it to Triage's [Mirror](../../playbooks/triage.md#mirror-to-the-tracker) operation, which adds the disclaimer and creates the issue on the configured tracker. Matt's skill created the GitHub issue with `gh issue create`; in zen that command lives only in the mirror's tracker config. Do NOT ask the owner to review before creating - just create it and share the path and URL.

<issue-template>

## Problem

A clear description of the bug or issue, including:
- What happens (actual behavior)
- What should happen (expected behavior)
- How to reproduce (if applicable)

## Root Cause Analysis

Describe what you found during investigation:
- The code path involved
- Why the current code fails
- Any contributing factors

Do NOT include specific file paths, line numbers, or implementation details that couple to current code layout. Describe modules, behaviors, and contracts instead. The issue should remain useful even after major refactors.

## TDD Fix Plan

A numbered list of RED-GREEN cycles:

1. **RED**: Write a test that [describes expected behavior]
   **GREEN**: [Minimal change to make it pass]

2. **RED**: Write a test that [describes next behavior]
   **GREEN**: [Minimal change to make it pass]

...

**REFACTOR**: [Any restructuring needed after all tests pass]

## Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] All new tests pass
- [ ] Existing tests still pass

</issue-template>

After creating the issue, print the note path and the issue URL and a one-line summary of the root cause.
