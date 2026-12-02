# Git guardrails (opt-in)

Sets up a PreToolUse hook that intercepts and blocks dangerous git commands before Claude executes them. It is a guard the owner opts into, never a default of `/correct`.

## What Gets Blocked

- `git push` (all variants including `--force`)
- `git reset --hard`
- `git clean -f` / `git clean -fd`
- `git branch -D`
- `git checkout .` / `git restore .`

When blocked, Claude sees a message telling it that it does not have authority to access these commands.

## Known limits (observed by running the script)

- **`git -C <dir> push` bypasses it.** The patterns match the literal text `git push`, and `git -C /tmp/x push origin main` does not contain it. The script exited 0 on that command. The same holds for any form that puts an option between `git` and the subcommand.
- **It fails open without `jq`.** The script reads the command with `jq`. With `jq` missing, `COMMAND` is empty, nothing matches, and the script exits 0 after printing `jq: command not found` to stderr. Check `command -v jq` before you rely on it.
- **A push block is opt-in only.** zen pushes the generation's own branch and opens its PR (Generation step 7, [Opening a PR](../../zen/playbooks/opening-a-pr.md)). A hook that blocks every `git push` stops that. Offer the push pattern only when the owner wants to push by hand, or remove `git push` and `push --force` from the list and keep the destructive ones.
- **It is a Claude Code hook.** PreToolUse hooks belong to Claude Code (inferred, not tested elsewhere). On Pi, put the same deny rules in the permission system that [Pi tool mapping](../../zen/references/pi-tools.md) names.
- It is a pattern match, so it is a guard against an agent's slip and not a security boundary.

## Steps

### 1. Ask scope

Ask the owner: install for **this project only** (`.claude/settings.json`) or **all projects** (`~/.claude/settings.json`)? Ask it with the other questions in the one message of the proposal, and recommend this project only.

### 2. Copy the hook script

The bundled script is at: [block-dangerous-git.sh](block-dangerous-git.sh), byte-identical to Matt's `scripts/block-dangerous-git.sh`.

Copy it to the target location based on scope:

- **Project**: `.claude/hooks/block-dangerous-git.sh`
- **Global**: `~/.claude/hooks/block-dangerous-git.sh`

Make it executable with `chmod +x`.

### 3. Add hook to settings

Add to the settings file for the scope you chose:

**Project** (`.claude/settings.json`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-dangerous-git.sh"
          }
        ]
      }
    ]
  }
}
```

**Global** (`~/.claude/settings.json`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "~/.claude/hooks/block-dangerous-git.sh"
          }
        ]
      }
    ]
  }
}
```

If the settings file already exists, merge the hook into the existing `hooks.PreToolUse` array. Don't overwrite other settings.

### 4. Ask about customization

Ask if the owner wants to add or remove any patterns from the blocked list (the push patterns first, per the limits above). Edit the copied script accordingly.

### 5. Verify

Run a quick test:

```bash
echo '{"tool_input":{"command":"git push origin main"}}' | <path-to-script>
```

Should exit with code 2 and print a BLOCKED message to stderr.
