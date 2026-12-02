# Refactor plan

How the [Refactoring](../../playbooks/refactoring.md) playbook plans a refactor that is planned work, from Matt Pocock's `request-refactor-plan`. This page is invoked when the user (the owner) wants to create a refactor request: go through the steps below. Use it when the owner wants to plan a refactor, create a refactoring RFC, or break a refactor into safe incremental steps. The plan is the plan of a generation: it lives in `.work/goal.md` per the [Generation](../../playbooks/generation.md) playbook, and the owner sees it once, in the proposal. You may skip steps if you don't consider them necessary.

1. Take the owner's long, detailed description of the problem they want to solve and any potential ideas for solutions. When the request is thin, ask for it in the Frame rounds the **grill** skill runs, not mid-build.

2. Explore the repo to verify their assertions and understand the current state of the codebase.

3. Check whether they have considered other options, and present other options to them, with your recommendation first (the **architect** skill's design it twice, for an interface).

4. Interview the owner about the implementation, in the Frame grilling rounds before the proposal. Be extremely detailed and thorough.

5. Hammer out the exact scope of the implementation. Work out what you plan to change and what you plan not to change. What stays out goes under `## Not doing`.

6. Look in the codebase to check for test coverage of this area of the codebase. If there is insufficient test coverage, the pin of playbook step 1 is the first plan step, and the owner's plans for testing are settled in the proposal, never asked mid-build.

7. Break the implementation into a plan of tiny commits. Remember Martin Fowler's advice to "make each refactoring step as small as possible, so that you can always see the program working." Shape them with the **principle-sequence-verifiable-units** skill.

8. Write the refactor plan into `.work/goal.md`, the home of the work. A GitHub issue (or the repository's tracker) with the same plan is an optional mirror, filed only when the repository mirrors its backlog there. Use the following template for the plan's content, each part in the goal file's section named after the arrow:

<refactor-plan-template>

## Problem Statement → `## Goal`

The problem that the developer is facing, from the developer's perspective.

## Solution → `## Goal`

The solution to the problem, from the developer's perspective.

## Commits → `## Plan`

A LONG, detailed implementation plan. Write the plan in plain English, breaking down the implementation into the tiniest commits possible. Each commit should leave the codebase in a working state.

## Decision Document → `## Goal`, decisions

A list of implementation decisions that were made. This can include:

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications from the developer
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets in the decisions. They may end up being outdated very quickly. Each plan step still names the files it changes, per Generation step 2.

## Testing Decisions → `## Done when`

A list of testing decisions that were made. Include:

- A description of what makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests (i.e. similar types of tests in the codebase)

## Out of Scope → `## Not doing`

A description of the things that are out of scope for this refactor.

## Further Notes (optional)

Any further notes about the refactor.

</refactor-plan-template>
