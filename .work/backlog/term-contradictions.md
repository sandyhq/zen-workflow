# Three places where zen's own pages disagree

Found by docs step 5 (Learn pages) on 2026-12-02. The Learn pages follow generation.md and the glossary; the skills still say otherwise.

- thermos's Models section defaults the reviewer to opus; generation step 6 picks the reviewer by the author's model family, "never by a fixed default".
- "phase" is a goal's stage (understand … ship) in the docs glossary and docs/reference/phases.json, but a chunk of work inside one session in zen-help/references/flows.md and PHASE-BOUNDARIES.md.
- goal-template.md calls a HITL step one "a person drives by hand… sequentially"; generation.md and the glossary call it "a step only a person can do".

Next step: pick one meaning for each and edit the losing page; rerun docs.mjs gen and check.
