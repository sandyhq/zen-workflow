# Docs review follow-ups

From the docs generation's review round (2026-12-02); each is a "consider", none breaks a reader today.

- docs.mjs gen writes pages before it validates phases: plan the output once and validate before writing.
- The generated map chart (choose-the-right-skill) reads as a sequential decision tree; flows.md has detours and yes/no splits. Encode edges at the source or label it an index.
- Six rewritten skills repeat the same effort-dispatch paragraph: one home, linked.
- The order rule checks only frontmatter terms; prose can use a later term unmarked.
- The quickstart probe can't see a signed-in first task.
- exercises accepts any non-zero exit as red, not the intended failure.
- built trusts docs/map.json for required routes.

Next step: pick the two with reader impact (map chart, effort paragraph), fix, rerun docs.mjs check.
