# Pi setup

The role lines are the same on Claude Code and Pi. What differs is the sheet path, how the runtime loads it, and how you list models. Detect models with the runtime's own tool and never write a slug you have not seen listed.

| Runtime | Sheet | Load | List models | Status |
| --- | --- | --- | --- | --- |
| Claude Code | `<config>/zen-models.md`, or `.claude/zen-models.md` at the repository root, which replaces it in that project | `@<config>/zen-models.md` in `<config>/CLAUDE.md`, or `@.claude/zen-models.md` in the repository root's `CLAUDE.md` | the `Agent` tool's model parameter | verified live |
| Pi | `zen-models.md` in the Pi agent directory, `$PI_CODING_AGENT_DIR` or `~/.pi/agent`, or `.claude/zen-models.md` at the repository root, which replaces it in that project | Pi has no include syntax for context files, so a line in `AGENTS.md` tells the agent to read the sheet (step 6 below) | `pi --list-models`, see [pi-tools.md](../../zen/references/pi-tools.md#model-names) and its `zen-setup` note | from Pi's docs; no live session |

Pi uses its row in place of the Claude Code paths and step 6's include line.

The sheet also carries a `default scope:` and a `default assurance:` line on both runtimes. A run with no owner watching works at those levels ([scope.md](../../zen/references/scope.md#when-none-is-given)).

## Pi

- **Step 2 (load current state).** Ask which sheet to configure, as on Claude Code. The project sheet is the same file Claude Code reads. It replaces the agent sheet's `pi models:` line too, so write that line into the project sheet when Pi needs one, and tell the owner to commit it.
- **Step 6 (wire it in).** For the user sheet, append this line to `AGENTS.md` in the Pi agent directory, with the sheet's resolved path, if it is not there: `Before a zen skill dispatches by its Models section, read <sheet path>; its lines override the skill's defaults.` For a project sheet, append the same line naming `.claude/zen-models.md` to the `AGENTS.md` or `CLAUDE.md` at the repository root, whichever exists, and tell the owner to commit both files.
