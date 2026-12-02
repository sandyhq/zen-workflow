---
name: principle-migrate-callers-then-delete-legacy-apis
description: "Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old API in the same wave instead of preserving compatibility layers."
disable-model-invocation: true
---

# Migrate Callers Then Delete Legacy APIs

- Update tests to assert the new contract, and delete tests that only protect pre-refactor implementation details

**When this applies:**
- No external users depend on backward compatibility
- The project can absorb coordinated breaking changes
- The new API is part of a simplification or refactor initiative

**Expand–contract, the one exception:**
Allowed only when one wave is not one verifiable unit: a wide refactor whose blast radius breaks so many call sites at once that no single change can land green. Then sequence it: expand (add the new form beside the old), migrate the callers in batches, each its own verifiable unit, and contract (delete the old form once no caller remains). The old form is deleted in the same generation; a compatibility layer that outlives the generation is the thing this principle forbids. The slicing is in the [Multi-phase plan](../zen/playbooks/multi-phase-plan.md#wide-refactors).
