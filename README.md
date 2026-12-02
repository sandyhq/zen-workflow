# zen

Agent skills for Claude Code and Pi that change what "done" means and who decides what.

1. **Done means a check passed on a clean checkout, not that it builds.** Every goal lists promises, and each promise names the command that proves it.
2. **You say yes twice per goal: to the proposal and to the result.** The work in between runs without you. Its state is committed in git, so any session picks it up where it stopped.
3. **Another model family reviews the work.** A model from a different family than the author's, such as GPT reviewing Claude, reads the whole change. New instructions also face a cold trial: a fresh agent must answer a key of questions from them alone.

Docs: **https://sandyhq.github.io/zen-workflow/**, from a quick start through the Learn path to a ladder of exercises.

## Install

Claude Code ([quick start](https://sandyhq.github.io/zen-workflow/quickstart/claude-code)):

```sh
claude plugin marketplace add sandyhq/zen-workflow
claude plugin install zen@zen
```

Pi ([quick start](https://sandyhq.github.io/zen-workflow/quickstart/pi)):

```sh
pi install git:github.com/sandyhq/zen-workflow
```

Then ask for something with `/zen:zen` on Claude Code or `/skill:zen` on Pi.

## What's here

| Path | What it is |
|---|---|
| `plugins/zen/skills/` | The skills. `.agents/skills` links here. |
| `plugins/zen/agents/` | Agent definitions the skills start (`zen-agent`, `comment-sicko`, the thermo-nuclear reviewers). |
| `.claude-plugin/`, `plugins/zen/.claude-plugin/` | The Claude Code marketplace entry and plugin manifest. |
| `package.json` | The Pi package: its `pi` field names the skills folder. |
| `docs/` | The docs site (VitePress). `node docs/tools/docs.mjs check` keeps it true to the skills. |

## License

MIT, see `LICENSE`. Upstream notices: `NOTICE.md`, `NOTICE-skills.md`, `LICENSE-cursor-team-kit`, `LICENSE-thermos`.
