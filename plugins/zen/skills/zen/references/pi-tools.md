# Pi tool mapping for zen

zen skills are written in Claude Code tool language (the `Skill` tool, the `Agent` tool, `AskUserQuestion`, Claude model names). On Pi the skills are the same files, loaded from the zen package. zen adds no tools to Pi, so Pi has none of the Claude tools for delegating, asking, or scheduling; this file says what to use instead. Read it when a zen skill names a Claude tool, a driver or bundled skill, or a Claude model. This file is Pi-specific.

## Tool actions

| zen / Claude action | Pi equivalent |
|------------------------|---------------|
| Read a file | `read` |
| Create a file | `write` |
| Edit a file | `edit` (exact text replacement) |
| Delete a file | `bash` (`rm`) |
| Run a shell command | `bash` |
| Search file contents / find files | `grep`, `find`, and `ls` when enabled, otherwise `bash` (`rg`, `grep`, `find`, `ls`). Pi enables only `read`, `bash`, `edit`, and `write` by default. |
| Fetch a URL | `bash` with `curl` / `wget` |
| Search the web | Pi has no web search tool. Use an MCP server that provides one. |
| Invoke a skill (the `Skill` tool, `/command`) | Skills load natively. The model reads a skill when its description matches; `/skill:<name>` forces one. |
| Dispatch a subagent (the `Agent`/`Task` tool) | The delegation tool the harness offers, if any, for example Zend's `create_chats`. Without one, do the piece yourself (see Subagent policy). |
| Dispatch N parallel subagents in one turn | One batch call with one request per piece, such as `create_chats` with N requests, so they all start together. Without a delegation tool, run the pieces one after another. |
| Wait for a subagent result | Follow the harness: Zend sends a `[Zend event: …]` message when each child settles, so end your turn after launching and do not poll. |
| Continue or steer a subagent (`SendMessage`) | The harness's message tool, such as Zend's `send_message` or `send_messages`. |
| List or stop subagents | The harness's tools, such as Zend's `list_chats` with `parent` set to your chat, and `interrupt_chat`. |
| Track tasks (the todolist; `TaskCreate` / `TaskUpdate`, or `TodoWrite` on Claude Code) | A todo tool the harness offers, such as Zend's `todos__todo`. Without one, keep the `todo.md` checklist zen describes for that case. |
| Ask the human a fixed-choice question (`AskUserQuestion`) | Pi has no ask tool of its own. Use the harness's form tool where it has one; otherwise ask in plain text, with your recommended answer and short labelled options. |
| Schedule a self-paced re-invocation (`ScheduleWakeup`) | Pi has no wakeup tool. Use a scheduler the harness offers; otherwise finish this pass, name the next check and when it is due, and end the turn. |
| Read this workspace's session transcripts (Claude Code's `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/projects/<encoded-cwd>/`) | Pi sessions live in `~/.pi/agent/sessions/--<cwd>--/` (under `$PI_CODING_AGENT_DIR` when set), where `<cwd>` is the working directory without its leading `/` and with each `/` as `-`. Each file opens with a `session` header line; every later line is an entry with an `id` and a `parentId`, and a message entry is `type: "message"` with `message.role` `user`, `assistant`, or `toolResult`. A session keeps abandoned branches in the same file, so follow `parentId` back from the last entry for the conversation that happened. The same privacy rule applies: read only this workspace's directory, never a glob across `sessions/`. |

## Subagent policy

zen's [Subagents](../SKILL.md#subagents) section applies on Pi through whatever delegation tool the harness offers:

- A `zen:<name>` agent type (`zen:zen-agent`, `zen:comment-sicko`, `zen:thermo-nuclear-review-subagent`, `zen:thermo-nuclear-code-quality-review-subagent`) maps to a generic delegate. The brief's first line is `Read <package>/plugins/zen/agents/<name>.md first and follow it as your instructions.`, with `<package>` the absolute path of the zen package that `pi list` shows; from this file the agent files are in [`../../../agents/`](../../../agents/). The lines zen's kickoff rule asks for come next.
- `general-purpose`, or no `subagent_type`, is a generic delegate with no agent file. Claude Code's built-in types such as `Explore` and `Plan` do not exist on Pi, so use a generic delegate and put the constraint in the brief.
- A read-only subagent (the `how` subagent) is told in its brief that it must not change files; a generic delegate keeps its edit tools.
- `isolation: "worktree"` maps to the tool's own worktree option where it has one. Otherwise create a worktree with `git worktree add` before launching and name its path in the brief.
- `model` is the resolved Pi model ID (see Model names), passed as the tool's model field, with the harness set to `pi` where the tool asks for one. A role's `@<level>`, or the sheet's `default effort` level, goes in the tool's effort field; `session` passes none.
- Without a delegation tool, do each piece yourself, one after another. The fan-out skills (`interrogate`, `why`, `how`, `arena`, `swarm`, `reflect`) degrade to a single sequential pass; say so in the result. A required independent review does not degrade. It stays blocked, as zen's Subagents section says.
- Keep the rest of the policy unchanged. Pass file pointers not inlined context, give each worker its own worktree when they write, review every subagent's diff yourself.

## Model names

Skills name models by the Claude aliases in their Models sections. On Pi, resolve the alias to a Pi model ID before you dispatch: use the column for the provider the session's current model comes from. Other providers use the `anthropic` column.

| Alias | `anthropic` | `openai` | `openai-codex` |
| --- | --- | --- | --- |
| `opus` | `anthropic/claude-opus-5-5` | `openai/gpt-6.1-sol` | `openai-codex/gpt-6.1-sol` |
| `fable` | `anthropic/claude-fable-5-2` | `openai/gpt-6-astra` | `openai-codex/gpt-6-astra` |
| `sonnet` | `anthropic/claude-sonnet-5-5` | `openai/gpt-6.1-sol` | `openai-codex/gpt-6.1-sol` |
| `haiku` | `anthropic/claude-haiku-5-5` | `openai/gpt-6-luna` | `openai-codex/gpt-6-luna` |

On the two OpenAI providers, prefer `gpt-6.2-sol` for `opus` and `sonnet` and `gpt-6.2-astra` for `fable` when `pi --list-models` lists them; otherwise use the ID in the table.

Pi warns that Anthropic bills Claude used through Pi per token, as extra usage, even on a Claude subscription.

A `pi models: opus=<provider/id>, sonnet=<provider/id>` line in the Pi override sheet points each alias it names at another Pi model, whatever the session's provider. Add one when the session's provider has no column above and Pi has no credentials for `anthropic`. A full `provider/id` passes through unchanged, and `inherit-parent` or `auto` runs the child on the parent session's current model. Diverse-model panels (`arena`, `interrogate`) stay diverse only while their aliases resolve to distinct models. If one model family is all you can reach, vary the reasoning effort and note in the verdict that diversity was reduced.

`/zen-setup` writes the configured model list. On Pi, keep the aliases and remap them with `pi models:`.

## Mandate and override sheet

Nothing is injected into a Pi session. Request `zen` explicitly with `/skill:zen`, or add a standing instruction to `AGENTS.md`.

Pi has no include syntax for context files, so read the override sheet yourself before a skill dispatches by its Models section. The sheet is `zen-models.md` in the Pi agent directory, which is `$PI_CODING_AGENT_DIR` when set and `~/.pi/agent` otherwise. A sheet committed at `.claude/zen-models.md` at the repository root replaces it in that project, as on Claude Code; read nothing from the agent directory's sheet then, so a project sheet that Pi users share needs its own `pi models:` line. `/zen-setup` adds a line to `AGENTS.md` that says where the sheet is.

## Driver and bundled skills zen references

The [driver policy](../SKILL.md#non-negotiables) selects the app driver. For skills and drivers named by these workflows, use these Pi equivalents:

| Skill or driver named in zen | On Pi |
|---------------------------------|-------|
| `run` (drive a CLI/TUI to see a change work) | Pi has no `run` skill. Run the app yourself via `bash` and observe the real output. |
| `verify` (the project's `.claude/skills/verify/`, or Claude Code's bundled `/verify`) | Pi does not discover `.claude/skills/`. Read the project skill's SKILL.md by path, or add `../.claude/skills` to the `skills` list in `.pi/settings.json`. Without a project skill, drive the app as for `run`. |
| Project UI driver | Drive the UI with whatever automation you have, or hand the user a concrete manual check. Do not claim done without observing the artifact. |
| `plugin-dev:skill-development` (Claude's SKILL.md authoring guidance) | Follow Pi's skills documentation and the Agent Skills specification. Keep `name` + `description` frontmatter, name the directory after the skill, and use progressive disclosure. |
| `loop` (recurring/self-paced re-invocation, used by `babysit`) | Pi has no `loop` command. Where a watcher blocks until the state changes (`gh pr checks --watch`, `watch-pr`), run it through `bash`. Otherwise use a scheduler the harness offers, or finish the pass and name the next check for the user. |

## Per-skill notes

No skill file carries a Pi line. zen's Platform Adaptation section points here, so read a skill's row before you follow that skill. Most skills need only the tables above. These need one more mapping:

| Skill | On Pi |
|-------|-------|
| `zen` | The todolist and the Subagents defaults map through the tables above. The Eval and Session pickup playbooks read transcripts from the Pi sessions directory (see Tool actions). |
| `interrogate` | Adversaries are delegates on the configured aliases (see Subagent policy). Keep the panel on distinct models (see Model names). |
| `recall` | Search the Pi sessions directory for this workspace (see Tool actions). Do not list or read `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/projects/`: it holds Claude Code transcripts, not this session's history. Match on `type: "message"` entries and their `message.role`. |
| `show-me-your-work` | Check the log against this run's Pi session file (see Tool actions), not a Claude Code transcript. |
| `zen-setup` | The Pi sheet is `zen-models.md` in the Pi agent directory, or a project's committed `.claude/zen-models.md` (see Mandate and override sheet). List models with `pi --list-models`. For a family whose model is not listed, offer a `pi models:` line (see Model names). The role rows and the five effort levels are identical. When the session runs on `anthropic`, tell the user that Pi bills Claude per token as extra usage and that each multi-model panel multiplies that cost. |
| `no-comments` | `zen:comment-sicko` maps to a delegate that reads its agent file first (see Subagent policy). Pass it the scope, not a request to run `/no-comments`, and run it in your checkout, not a new worktree, because a worktree starts from `HEAD` and lacks the scope's uncommitted changes. |
| `teach` | Running `how` and `why` in parallel maps to two delegates, or one after the other without a delegation tool. Pi has no image generation tool, so draw with Mermaid or plain text. |
| `create-verification-skill` | The generated skill lands under `.claude/skills/verify/` on Claude Code. Write it where Pi discovers project skills, `.pi/skills/verify/` or `.agents/skills/verify/`, instead. The app-driving harness is platform-neutral. |
| `maintain-verification-skill` | The parallel per-feature source readers map to delegates. The project-local skill lives under `.pi/skills/` or `.agents/skills/`, not `.claude/skills/`. |
| `create-formal-verification-skill` | Write the generated skill where Pi discovers project skills, `.pi/skills/<area>/` or `.agents/skills/<area>/`, named for the area it verifies. The verifier and its run command are platform-neutral. |
| `maintain-formal-verification-skill` | Project skills, the formal verification skill among them, live under `.pi/skills/` or `.agents/skills/`. |
| `babysit` | `loop` and `AskUserQuestion` resolve through the tables above. |
| `automate-me` | `plugin-dev:skill-development` resolves through the skills table above. The workspace's transcripts are its Pi sessions directory (see Tool actions). Pi does not discover `.claude/skills/`, so write the mode skill to `.pi/skills/<handle>-mode/SKILL.md` or `.agents/skills/<handle>-mode/SKILL.md` instead. |
| `architect` | A large or contested design goes through the **arena** skill, so its fan-out and model aliases apply here too. |
| `arena` | The parallel candidates and the cross-judge are delegates on the configured aliases (see Model names). |
| `how` | The one read-only subagent is a delegate told it must not change files (see Subagent policy). |
| `reflect` | The transcript finder reads Pi sessions too. Pass it this workspace's Pi sessions directory (see Tool actions) in place of Claude Code's projects directory. It follows the session's active branch to its opening prompt. Skill files load from the Pi package directory that `pi list` shows, not `${CLAUDE_CODE_PLUGIN_CACHE_DIR:-${CLAUDE_CONFIG_DIR:-$HOME/.claude}/plugins}/`, so treat reads under that directory as plugin skill reads. For a zen skill, never edit the installed package in that directory. Pi does not discover `.claude/skills/` or Claude Code's personal skills folder, so before approval show the destination in Pi's skill folders, and after approval copy the skill folder there: `.pi/skills/<skill>/` for a project copy, or `<skill>/` in the Pi agent directory's `skills/` folder for a personal one. That folder is `$PI_CODING_AGENT_DIR/skills/` when `PI_CODING_AGENT_DIR` is set, and `~/.pi/agent/skills/` otherwise. Pi loads `.pi/skills/` only in a trusted project. Edit a project or personal skill where it already lives. Pi names a package skill by its bare name, and on a name collision keeps the project skill over the personal one and the personal one over the package's, with a warning. So the edited copy is not a separate skill beside the package's copy, as the skill says for Claude Code: it replaces the package's copy in Pi's skill list and for `/skill:<skill>`. A read of the package file by path still opens the package's copy. |
| `swarm` | Each worker is a delegate on the configured alias. Give each writing worker its own worktree or output directory (see Subagent policy). |
| `why` | List MCP servers from the tools Pi exposes to the session or `pi mcp list`, not from `.mcp.json` or `claude mcp list`. |

## Vendored scripts

`skills/zen/scripts/` ships the `watch-pr` PR watcher and `worktree-audit.mjs`. These scripts use bun and Node.js and run the same on Pi; invoke them through `bash`. They need `bun` and `gh`, or `origin` when the forge is Origin. Run `worktree-audit.mjs` with `node`, as its shebang does. The audit follows each link in a worktree's ancestor directories with `stat` and matches it by the directory it lands on, under bun and node alike. A worktree whose own path bun cannot resolve loses its last chat and lands in `review`. A dangling or looping link is ignored. Any other link that `stat` cannot follow puts every worktree under the link's directory in `review`, with a warning that names the link. `worktree-audit.mjs` finds each worktree's last chat in each transcript directory that exists: Claude Code's projects under `$CLAUDE_CONFIG_DIR` (default `~/.claude`) and Pi's `sessions/` under `$PI_CODING_AGENT_DIR` (default `~/.pi/agent`). Pass transcript directories after the repo path to scan others instead. It imports the transcript walker from `skills/reflect/scripts/find-transcript.mjs`, so keep the `reflect` skill installed beside `zen`.

## Instructions file

Where a zen skill says "your instructions file", on Pi that is `AGENTS.md` or `CLAUDE.md`, which Pi loads from the working directory and each parent directory, plus `~/.pi/agent/AGENTS.md` for every directory. On Claude Code it is `CLAUDE.md`.
