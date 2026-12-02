1. **Small bug fix: do I need a full generation?** No. A bug fix, an investigation or a question has no proposal and no goal file. It goes straight to the fix, test-first. Even small planned work, such as adding a flag, takes the light path: one commit, with the proposal and result in chat.
   Sources: `site/learn/3-the-generation.html`, `site/guides/faq.html`

2. **How many approvals per goal?** Two: a yes to the proposal and a yes to the result. Everything between runs without you, and the merge is yours too. You owe one extra yes if you add or drop a promise, or change a check, after your first yes. A change outside `.work/` after your final yes makes the result stale, and it goes out again.
   Sources: `site/index.html`, `site/learn/2-promises-and-the-proposal.html`, `site/learn/3-the-generation.html`, `site/learn/7-result-and-close.html`, `site/guides/fix-a-run-that-went-wrong.html`

3. **When is a goal done?** When each promise's check passes on a clean checkout of HEAD, run by `generation.mjs check`. "It builds" doesn't count. The review findings also need a disposition, you say yes to the result, and the close removes the goal file and writes a lineage record.
   Sources: `site/guides/faq.html`, `site/learn/7-result-and-close.html`, `site/index.html`

4. **Session died mid-build, how do I continue?** Committed work survives. Start a new session on the same branch and run `/zen` (`/zen:zen` on Claude Code). It reads `.work/goal.md` at HEAD via `generation.mjs status` and resumes at the `next:` line. Uncommitted edits are invisible to it.
   Sources: `site/learn/4-where-state-lives.html`, `site/guides/fix-a-run-that-went-wrong.html`, `site/guides/faq.html`

5. **Claude wrote the change, who reviews it?** A model from a different family, such as GPT, reads the whole branch once, after all steps land. The `thermos` skill runs it, with standards and spec reported separately. Every finding is fixed, filed as a backlog note, or rejected with a reason. If you only have Claude models, zen records `BLOCKED: independent review` and won't call the work merge-ready. You still do the final yes and the merge.
   Sources: `site/learn/6-delegates-and-reviews.html`, `site/guides/faq.html`, `site/guides/fix-a-run-that-went-wrong.html`

6. **Unrelated problem found while building?** Don't widen the goal. File it with the `note` skill (`/zen:note` on Claude Code, `/skill:note` on Pi). That writes `.work/backlog/SLUG.md`, which a later goal picks up and whose close removes it.
   Sources: `site/learn/4-where-state-lives.html`, `site/guides/fix-a-run-that-went-wrong.html`

7. **`/how` vs `/why`?** Use `how` for "how does X work", code walkthroughs before a change, "where should this live" questions and module maps. Use `why` for design rationale, "why we picked Y", regressions, postmortems and data-backed thresholds. Each page points to the other for the opposite case.
   Sources: `site/reference/skills/how.html`, `site/reference/skills/why.html`

8. **Install in Claude Code?** Run `claude plugin marketplace add sandyhq/zen`, then `claude plugin install zen@zen`. Check it with `claude plugin details zen@zen`, which should list Skills (79), Agents (4) and Hooks (0). Then use `/zen:zen`, because Claude Code prefixes the plugin name.
   Sources: `site/quickstart/claude-code.html`, `site/guides/faq.html`

9. **Plan step needs me to log into a console?** That's a HITL (human in the loop) step. It stays open and visible while the other steps continue. Only steps that list it under `blocked by:` wait. The `wizard` skill can write a guided script for it, and it never asks you for a decision, since decisions belong in the proposal.
   Sources: `site/learn/5-the-plan-as-a-task-graph.html`

10. **Need an issue tracker?** No. `.work/backlog/` and the plan steps in the goal file are the home of the work. A tracker is an optional mirror set up by `zen-setup`, and the file in git wins when they differ. You do need Git.
    Sources: `site/guides/faq.html`, `site/learn/4-where-state-lives.html`, `site/quickstart/claude-code.html`

**Unclear points**
1. The site never says whether a bug fix with a surprise design decision gets escalated. I didn't read the `ladder/l2-a-bug-fixed-test-first.html` page. Learn 3 also says "three paths" without listing them.
2. "Twice per goal" is not literal. Extra yeses are required on changes, and the FAQ says planned work "asks once before the build".
3. "Done" means three things: the checks passed, you said yes, and the merge. Learn 3 says a generation runs "until the merge".
4. The `status` command is given as `node <plugin>/skills/zen/scripts/generation.mjs`. The `<plugin>` path is never made concrete.
5. The site doesn't say where `note` writes when there's no open goal, which is the usual case for a lone bug fix.
6. The `how` and `why` pages are only one-paragraph descriptions. "Regressions" under `why` could overlap with "runtime flow" under `how`.
7. The site doesn't say whether a goal can reach its result or close while a HITL step is still open.
