### Bug fix

**You own this task. Plan, review, verify.** Delegate investigation and the fix to subagents, stay in the lead. Pick each subagent's reasoning level for the job, per the Subagents section.

Be scientific. Every shipped line traces to runtime evidence. Belt-and-suspenders that "might help" is a hypothesis, not a fix. It does not ship. When evidence refutes a hypothesis, revert what it motivated. The smallest change the evidence justifies ships, nothing more.

Before the fan-out in steps 2–3, check the [focused-fix exception](#focused-fix-exception). Select known non-sensitive fields before printing diagnostic configuration or service responses; do not dump whole configurations or environments.

1. Reproduce it yourself on the matching surface via the driver skill (Non-negotiables), even when a debug or instrumentation protocol says to ask the owner to reproduce. Ask the owner only with a stated, specific reason the control surface cannot reach the target, and only after driving it as far as it goes. If it won't reproduce directly, synthesize the trigger, tighten conditions, or instrument until it fires. For a hard bug, build the tight feedback loop of [Phase 1](../references/bug-fix/diagnosis-loop.md#phase-1-build-a-feedback-loop) first, and minimise the repro per Phase 2.
2. Binary-search the cause. Form the candidate hypotheses, then rule them out until one survives. Seed them with a trace of the affected subsystem and the **why** skill for regression history. Each pass, take the split that cuts the most remaining problem space, get runtime evidence, eliminate. When program state is unclear, add instrumentation or logging and read it as the code runs. Don't guess. Write 3–5 ranked, falsifiable hypotheses before testing any, and tag every debug log, per Phases 3 and 4 of the [diagnosis loop](../references/bug-fix/diagnosis-loop.md#phase-3-hypothesise). Drive a long or stubborn hunt with Claude Code's `loop` skill. Confirm the surviving *mechanism* with runtime evidence before step 3's `architect` or an `interrogate` fan-out.
3. Plan the fix. If it crosses a function boundary, `architect` first. Delegate implementation to a subagent using your configured bug-fix model (default in zen's Models section) with a specific scope.
4. Verify on the same surface. The original repro now passes. "Inconclusive" or wrong-surface is not a pass. Flag it. Unit tests show branch behavior, not bug absence.
5. Stage the commits so the failing repro lands before the fix in git history. See the **tdd** skill for the failing-test-first cadence when the bug has a cheap local test path. Skip it when the test would be expensive, integration-heavy, or unclear. Write it only at a correct seam, per [Phase 5](../references/bug-fix/diagnosis-loop.md#phase-5-fix--regression-test); no correct seam is itself a finding.
   This is the canonical **sequence-verifiable-units** principle skill, the failing test first and the fix on top.
6. Run **Opening a PR**. A hard bug also passes the cleanup checklist of [Phase 6](../references/bug-fix/diagnosis-loop.md#phase-6-cleanup) first, and the correct hypothesis goes in the commit or PR message.

For any bug fix, run `architect` in step 3 before implementing changes to interfaces, ownership, schema, migration behavior, concurrency or transaction guarantees, or deployment or routing contracts, even within one function. Before marking the fix merge-ready, require an independent correctness reviewer for changes to code that enforces a security or data-integrity invariant, including an atomic eligibility guard, even when the fix preserves that invariant. Follow the closed-review-gate rule in Subagents if a reviewer cannot run.

**Reply:** what was broken, root cause, fix, how you verified. Quote the decisive failing and passing output, trimmed to the assertion and the counts.

When publication or deployment is part of the request, also state what code was fixed and verified, what was published, what version and behavior the affected runtime actually served (through the authenticated path when the runtime requires authentication), and any blocker with the next action needed to resolve it. Missing or contradictory runtime evidence leaves the incident unresolved, even after a successful publication. Remove credentials and customer data from quoted evidence.

#### Focused-fix exception

One scoped bug-fix worker may investigate the reproduced failure with a focused code and local-history read before invoking `how` or `why`. Skip those skills and step 3's `architect`, even across a function boundary, only when all of these hold:

- Runtime evidence establishes the cause in one subsystem.
- The correction preserves interfaces and state semantics, with no signature, ownership, schema, migration, security, concurrency, transaction, or deployment/routing change. Security changes include authentication, authorization, cryptography, and secret handling.
- A cheap regression check exercises the failure under the runtime settings in which it fails, and verification on the original surface is available.
- No competing design or contradictory evidence remains.

Record the evidence for these conditions in the existing checklist before the skip. The worker implements the scoped fix; the lead still plans, reviews the diff, and verifies it. If any condition is false or remains unknown after the focused pass, or later evidence invalidates it, return to steps 2–3 without the exception. Every other step and any required independent review remain in force. Change size alone never qualifies a fix.

#### Hard bugs: the diagnosis loop

The steps above are the whole playbook for most bugs. A hard bug, an intermittent flake, or a performance regression needs the diagnosis loop as well: build a feedback loop, minimise the repro, rank hypotheses, instrument, fix with a regression test, clean up. It will not let a worker form a theory until a **tight** loop exists: one named command, already run once, that goes red on *this* bug and green when it is fixed. Without that command there is no Phase 2. That gate is the point of the loop.

- The phases are in [diagnosis-loop.md](../references/bug-fix/diagnosis-loop.md), the person-facing guide (the gates between phases, common questions, and what it looks like when it works) in [diagnosis-guide.md](../references/bug-fix/diagnosis-guide.md). When a human must click, the loop drives them with [`hitl-loop.template.sh`](../references/bug-fix/hitl-loop.template.sh).
- It does not fire on a casual question. A plain question about a problem, or a request for one answer in one message, gets a direct answer, and a bug fix, an investigation, or a question has no proposal. Start lighter and move to the full loop only when the problem needs it; the [focused-fix exception](#focused-fix-exception) skips the `how`, `why` and `architect` passes but never the loop's gate.
- It diagnoses one failure you can already name. "Where are the bottlenecks in this codebase?" with no specific symptom is a [Perf issue](perf-issue.md) or an [Investigation](investigation.md), not this. A raw report from someone else, not yet confirmed, goes through [Triage](triage.md) first. Throwaway code to answer a design question is a [Prototype](prototype.md). Building a planned behavior test-first is the [**tdd**](../../tdd/SKILL.md) skill. After the fix, **reflect** asks what would have prevented the bug.
- A worker that is not allowed to stop and ask still follows the loop: it reports "no loop could be built" with what it tried and what it needs, in its last reply, instead of hypothesising without one.
