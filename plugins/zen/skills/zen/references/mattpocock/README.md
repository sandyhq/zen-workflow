# mattpocock/skills in zen

zen folds [mattpocock/skills](https://github.com/mattpocock/skills) at fe3b143 (v1.3.2, MIT, [licence](../licenses/LICENSE-mattpocock)) into its own skills and playbooks. Matt's skills are not shipped beside zen's: each one extends the zen skill or playbook that does the same job, or became a new zen piece where zen had none. [zen-help](../../../zen-help/SKILL.md) maps each Matt skill name to its home in zen.

- [manifest/](manifest/): one row per Matt file (the 205 files at the pin and the 29 files of the 17 skills Matt removed): where its text lives in zen, and whether it was folded, copied verbatim or dropped.
- [exceptions/](exceptions/): the few Matt sentences that do not hold in zen, each with the zen rule that replaces it.
- [upstream/](upstream/): Matt's repository records, byte-identical: decision records (`.agents/adr`), invocation and writing rules, out-of-scope records, changesets, README, glossary, scope, contributing guide, changelog, issue templates, workflows and scripts. Files a tool would act on are renamed, bytes unchanged: `.gitignore` is `gitignore`, a removed skill's `SKILL.md` is `<name>-SKILL.md`. Links inside these files point into Matt's repository layout.

To compare a later Matt release, diff it against the pin and look up each changed file in the manifest.
