# Triage labels

The [Triage playbook](../../playbooks/triage.md) speaks in terms of five canonical triage roles. This file maps those roles to the actual label strings used in this repo's issue tracker. A repo that mirrors its backlog notes to a tracker keeps its own copy of this table in `docs/agents/triage-labels.md`.

| Label in mattpocock/skills | Label in our tracker | Meaning                                  |
| -------------------------- | -------------------- | ---------------------------------------- |
| `needs-triage`             | `needs-triage`       | Maintainer needs to evaluate this issue  |
| `needs-info`               | `needs-info`         | Waiting on reporter for more information |
| `ready-for-agent`          | `ready-for-agent`    | Fully specified, ready for an AFK agent  |
| `ready-for-human`          | `ready-for-human`    | Requires human implementation            |
| `wontfix`                  | `wontfix`            | Will not be actioned                     |

When a skill mentions a role (e.g. "apply the AFK-ready triage label"), use the corresponding label string from this table.

Judge every issue against the repo's scope page before picking a state: `SCOPE.md` where the repo has one, otherwise the non-goals in `docs/vision.md` ([layout](../layout.md)). Rejections close as "not planned".

The two category roles map the same way: `bug` and `enhancement`. The label vocabulary is five state labels and two category labels, and the tracker must have them before triage applies one. `setup-matt-pocock-skills` writes the vocabulary into `docs/agents/triage-labels.md` but does not create the labels in your tracker. Create them yourself, once, with `gh label create` or the tracker's UI.
