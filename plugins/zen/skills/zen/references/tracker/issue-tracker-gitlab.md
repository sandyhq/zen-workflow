# Issue tracker: GitLab

Issues and specs for this repo live as GitLab issues. Use the [`glab`](https://gitlab.com/gitlab-org/cli) CLI for all operations.

## Conventions

- **Create an issue**: `glab issue create --title "..." --description "..."`. Use a heredoc for multi-line descriptions. Pass `--description -` to open an editor.
- **Read an issue**: `glab issue view <number> --comments`. Use `-F json` for machine-readable output.
- **List issues**: `glab issue list -O json` with appropriate `--label` filters.
- **Comment on an issue**: `glab issue note <number> --message "..."`. GitLab calls comments "notes".
- **Apply / remove labels**: `glab issue update <number> --label "..."` / `--unlabel "..."`. Multiple labels can be comma-separated or by repeating the flag.
- **Close**: `glab issue close <number>`. `glab issue close` does not accept a closing comment, so post the explanation first with `glab issue note <number> --message "..."`, then close.
- **Merge requests**: GitLab calls PRs "merge requests". Use `glab mr create`, `glab mr view`, `glab mr note`, etc., the same shape as `gh pr ...` with `mr` in place of `pr` and `note`/`--message` in place of `comment`/`--body`.

Infer the repo from `git remote -v`; `glab` does this automatically when run inside a clone.

## Mirror a generation

`.work/goal.md` in git is the source; GitLab gets a one-way copy ([Layout](../layout.md#issue-tracker-and-domain-docs)), built from what GitLab Free has. Publishing writes outside git, so it needs its own yes: the owner's yes to the proposal does not cover it. Show the owner the dry run, with its target, and publish after they say yes to that. Run from the repository root:

- `generation.mjs publish gitlab --repo <group/name> --dry-run` prints the `glab` script and calls nothing. `--repo` is required and every `glab` call in the script names it. Read the script first.
- `generation.mjs publish gitlab --repo <group/name>` runs it once: the epic and each story are issues labelled `type:epic` and `type:story`, each story linked to the epic (`relates_to`); each plan step is a GitLab task, a child item of its story or of the epic issue (`glab work-items create --type task --parent`, an experimental `glab` command), labelled `type:task` and `ready-for-agent` or `ready-for-human`; its `blocked by:` steps go as a `Blocked by: #<n>` note. Every description ends in `source: goal.md@<sha>, edit there`. Every issue stays open; publish closes nothing. It then commits `.work/mirror/gitlab.tsv`, the record of which issue is which, and refuses to run again while that record exists. It refuses before any call when the plan has a cycle or an unknown blocker, or when `goal.md` names another branch.
- `generation.mjs drift gitlab` reads the project and the issue numbers from that record and names each issue that is gone or whose title or description (whitespace too) differs from `goal.md` at the recorded commit, and exits 1. It writes nothing: carry what you keep into `goal.md` by hand, then commit.

Tasks are on every tier ([Tasks](https://docs.gitlab.com/user/tasks/)); epics and blocking links need Premium ([Epics](https://docs.gitlab.com/user/group/epics/), [blocked items](https://docs.gitlab.com/user/work_items/linked_items/#blocked-items)), so the mirror uses neither.

## Merge requests as a triage surface

**MRs as a request surface: no.** _(Set to `yes` if this repo treats external merge requests as feature requests; `/triage` reads this flag.)_

When set to `yes`, MRs run through the same labels and states as issues, using the `glab mr` equivalents:

- **Read an MR**: `glab mr view <number> --comments` and `glab mr diff <number>` for the diff.
- **List external MRs for triage**: `glab mr list -O json`, then keep only MRs whose author is not a project member/owner (a contributor's MR, not a maintainer's in-flight work).
- **Comment / label / close**: `glab mr note`, `glab mr update --label`/`--unlabel`, `glab mr close`.

Unlike GitHub, GitLab numbers issues and MRs separately, so `#42` is unambiguous once you know which surface the maintainer means.

## When a skill says "publish to the issue tracker"

Create a GitLab issue.

## When a skill says "fetch the relevant ticket"

Run `glab issue view <number> --comments`.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single issue with **child** issues as tickets.

- **Map**: a single issue labelled `wayfinder:map`, holding the Notes / Decisions-so-far / Fog body. `glab issue create --label wayfinder:map`. (On GitLab tiers with native epics, an epic may hold the map instead; a labelled issue works everywhere.)
- **Child ticket**: an issue carrying `Part of #<map>` at the top of its description, linked to the map (`glab issue create --linked-issues <map> --link-type relates_to`), and labels `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`). Once claimed, the ticket is assigned to the driving dev.
- **Blocking**: GitLab's **native blocking link**, the canonical, UI-visible representation. Add it with the `/blocked_by #<n>` quick action, posted as a note (`glab issue note <child> --message "/blocked_by #<blocker>"`). Native blocking links are a Premium/Ultimate feature; on the free tier (or where unavailable) fall back to a `Blocked by: #<n>, #<n>` line at the top of the description. A ticket is unblocked when every blocker is closed.
- **Frontier query**: list the map's children with `glab api projects/:id/issues/<map>/links`, keeping open issues that carry a `wayfinder:<type>` label; drop any with an open blocker: a native `blocked_by` link to an open issue (`glab api projects/:id/issues/<child-iid>/links`), or an open issue in the `Blocked by` line, or an assignee; first in map order wins.
- **Claim**: `glab issue update <n> --assignee @me`, the session's first write.
- **Resolve**: `glab issue note <n> --message "<answer>"`, then `glab issue close <n>`, then append a context pointer (gist + link) to the map's Decisions-so-far.
