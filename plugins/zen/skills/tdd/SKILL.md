---
name: tdd
description: "Test-driven development: red → green slices at agreed seams, and the regression test written before a bug fix. Use only when the owner explicitly asks for TDD, test-first work, red-green-refactor, a failing test, a regression test, or integration tests, OR when a plan step names the loop, OR when the bug has a cheap local test target. Skip casual mentions of tests, and skip when the test path is unclear, expensive, integration-heavy, or not requested."
---

# Test-Driven Development

TDD is the red → green loop. This skill is the reference that makes that loop produce tests worth keeping: what a good test is, where tests go, the anti-patterns, and the rules of the loop. Every section applies on every cycle: consult them before and during the loop, not after. It is a **reference**, not a driver: it holds the rules of the loop, and something else (you, or the build step of the [Feature](../zen/playbooks/feature.md) playbook) runs the session that applies them.

It has two uses. The full loop, below, builds a behavior or a fix test-first, one slice at a time. The [bug-fix cadence](#tdd-bug-fix) is the narrow case: one regression test that fails before the fix and passes after it. Both follow the same rules.

When exploring the codebase, read the project's glossary if it exists (the page [layout](../zen/references/layout.md) names, or the repository's own `GLOSSARY.md`) so test names and interface vocabulary match the project's domain language, and respect the decision records (ADRs) in the area you're touching.

## When to use it

Type `/tdd`, or the agent reaches for it when a task fits: building a feature or fixing a bug test-first, or when you say "red-green-refactor". Reach for it when there is a concrete behavior to build, with an input and an observable output, and you want tests that survive a refactor.

| Your situation | Where to go |
| --- | --- |
| A behavior with defined inputs and outputs (business logic, a request/response contract, a transformation, validation) | this skill |
| The behavior isn't pinned down yet | the [Generation playbook](../zen/playbooks/generation.md), whose proposal also agrees the test seams before any code is written |
| The question is really the shape of the interface, not the tests | [architect](../architect/SKILL.md) |
| You have a plan with steps and want the whole build run for you | the [Feature playbook](../zen/playbooks/feature.md), which applies this skill per step |
| A bug with a clear, cheap test path | the [bug-fix cadence](#tdd-bug-fix) below, inside the [Bug fix playbook](../zen/playbooks/bug-fix.md) |
| Config, wiring, glue, type annotations, straight CRUD delegation | nothing here fits well; see the open gap in the [guide](references/guide.md#when-to-reach-for-it) |

The [guide](references/guide.md) explains the loop for people: the three terms it rests on, the common questions, and what it looks like when it is working. The skill is stateless and writes no files of its own. It needs the **architect** skill installed beside it, which holds the interface-design vocabulary.

## What a good test is

Tests verify behavior through public interfaces, not implementation details. Code can change entirely; tests shouldn't. A good test reads like a specification: "user can checkout with valid cart" tells you exactly what capability exists, and it survives refactors because it doesn't care about internal structure.

See [tests.md](references/tests.md) for examples and [mocking.md](references/mocking.md) for mocking guidelines.

## Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe behavior without reaching inside. Tests live at seams, never against internals.

**Test only at pre-agreed seams.** Before writing any test, write down the seams under test and confirm them with the owner. No test is written at an unconfirmed seam. You can't test everything, so agreeing the seams up front is how testing effort lands on the critical paths and complex logic instead of every edge case.

Ask: "What's the public interface, and which seams should we test?" Give each proposed seam a one-line note on what it catches and what it misses.

Nothing waits on the owner mid-build, so zen settles the seams before the build, not during it. In a generation, the question goes into the proposal ([Generation](../zen/playbooks/generation.md) step 3) and the agreed seams are written into the plan step that builds the behavior; a worker tests only at the seams its step names, and a seam it needs that the plan lacks goes in its last reply as text, with no test written there. Outside planned work there is no proposal: name the seams, each with its one-line note, in your first message and proceed on them; the owner's correction changes the next cycle, not the finished one.

When the shape of that interface is itself in question (how deep the module is, where the seam belongs, what the interface should expose), read the **architect** skill by path (`../architect/SKILL.md`) for the vocabulary. It is the shared source of the module, interface, depth, seam, adapter, leverage and locality terms, and it is a reference to consult, not a session to run.

## Anti-patterns

- **Implementation-coupled**: mocks internal collaborators, tests private methods, or verifies through a side channel (querying the database instead of using the interface). The tell: the test breaks when you refactor but behavior hasn't changed.
- **Tautological**: the assertion recomputes the expected value the way the code does (`expect(add(a, b)).toBe(a + b)`, a snapshot derived by hand the same way, a constant asserted equal to itself), so it passes by construction and can never disagree with the code. Expected values must come from an independent source of truth: a known-good literal, a worked example, the spec.
- **Horizontal slicing**: writing all tests first, then all implementation. Bulk tests verify _imagined_ behavior: you test the _shape_ of things rather than user-facing behavior, the tests go insensitive to real changes, and you commit to test structure before understanding the implementation. Work in **vertical slices** instead: one test → one implementation → repeat, each test a **tracer bullet** that responds to what the last cycle taught you.

## Rules of the loop

- **Red before green.** Write the failing test first, then only enough code to pass it. Don't anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of the loop.** It belongs to the review stage (Generation step 6, the **thermos** skill at [`../thermos/SKILL.md`](../thermos/SKILL.md)) or the [Refactoring playbook](../zen/playbooks/refactoring.md), not the red → green implementation cycle.

## TDD Bug Fix

When fixing a bug with a clear, cheap test path, make the broken behavior executable before changing production code. The goal is a focused regression test that fails before the fix and passes after it.

Do not force a test when it would be impractical. If the available test would require broad harness setup, brittle mocks, slow end-to-end infrastructure, production-only state, vague reproduction steps, or large unrelated fixture churn, skip adding a new test and use the closest useful verification instead.

### Workflow

1. **Understand the bug.** Identify the intended behavior, current behavior, affected path, and smallest observable reproduction.
2. **Choose the narrowest executable check.** Prefer the closest unit, component, integration, or regression test already used for that codepath. If you find no practical test path, do not create one from scratch just to satisfy the workflow.
3. **Write the failing test first.** Add the smallest focused test that would have caught the bug. The test should encode intended behavior, not mirror the current implementation.
4. **Run the new test before fixing.** Confirm it fails for the intended reason. Quote the failure content, not the assertion line: an exception, an empty result against a literal, and the predicted mismatch all print red, and only the last one shows the test measures the bug. If it passes or fails for an unrelated reason, correct the test or reproduction before editing the implementation.
5. **Fix the bug.** Make the smallest production change that satisfies the intended behavior while preserving the contracts callers of the changed code rely on.
6. **Rerun the regression test.** Confirm the test now passes.

### If a Failing Test Is Impractical

Use the closest executable regression check instead: a targeted script, manual reproduction command, browser automation, snapshot comparison, log assertion, or focused integration check.

Prefer no new test over a bad test. A bad test is one that mostly tests mocks, encodes current implementation details, depends on timing or unrelated global state, needs expensive infrastructure for a small fix, or would be deleted immediately after verifying the fix.

### Guardrails

- Do not change tests merely to match a wrong implementation.
- Do not weaken existing assertions unless the expected behavior has genuinely changed and the reason is clear.
- Keep the regression test focused on the bug. Avoid broad fixture churn or unrelated coverage expansion.
- If the bug is flaky, make the test deterministic where possible and document the signal being locked down.
- If the bug exposes a broader class of failures, first land the focused regression path, then consider additional sibling coverage.

### Final Response

Report the evidence, not just the outcome:

- Name the failing-before test or executable check and quote the failure it produced, trimmed to the diff.
- Name the passing-after test run and any other validation performed.
- If failing-before evidence could not be demonstrated, state why and describe the closest regression check used instead.
