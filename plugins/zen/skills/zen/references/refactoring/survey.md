# Architecture survey

The survey step of the [Refactoring](../../playbooks/refactoring.md) playbook, from Matt Pocock's `improve-codebase-architecture`. You invoke this by typing `/improve-codebase-architecture`, or by asking where the codebase should improve or "how can we make this change easy?"; the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) will not reach for it on its own.

Surface architectural friction and propose **deepening opportunities**: refactors that turn shallow modules into deep ones. These are places where a shallow module (an interface nearly as complex as the thing it hides) could become a deep one. The aim is testability and AI-navigability. It writes them up as a self-contained HTML report, and then [grills](https://www.aihero.dev/ai-coding-dictionary/grilling) you through the one you pick.

It never changes the code. The whole run produces a conversation and one HTML file in your OS temp directory. You do the refactor later, in a separate [session](https://www.aihero.dev/ai-coding-dictionary/session), through the normal build flow: the chosen candidate becomes a goal for the [Generation](../../playbooks/generation.md) playbook, whose build runs the Refactoring steps. This makes it a survey, not a refactoring tool, so you can run it on a codebase you are not ready to touch yet.

Two filters stop the report from becoming generic cleanup advice. First, every candidate must pass the **deletion test**: if you removed this module, would its complexity move behind a smaller interface, or spread across the callers? Only the first case gets a card. Second, unless you point it at a specific area, it reads recent commit history first and focuses the scan on paths that change often. A deepening in code that nobody touches is a refactor that never pays back.

This survey is _informed_ by the project's domain model and built on a shared design vocabulary:

- Read the [architect](../../../architect/SKILL.md#vocabulary) skill for the architecture vocabulary (**module**, **interface**, **depth**, **seam**, **adapter**, **leverage**, **locality**) and its principles (the deletion test, "the interface is the test surface", "one adapter = hypothetical seam, two = real"). Use these terms exactly in every suggestion, and don't drift into "component," "service," "API," or "boundary." [HTML-REPORT.md](HTML-REPORT.md) calls this vocabulary "the `/codebase-design` skill", Matt's name for it.
- The domain language in the glossary (the repository's own `GLOSSARY.md`, or the home [Layout](../layout.md) names) gives names to good seams; decision records (ADRs in `docs/adr/`, or `docs/decisions/` per Layout) record decisions this survey should not re-litigate.

## When to reach for it

It is not a step in the main build loop. You run it periodically to queue up more work that improves the codebase. People use it in four situations:

| Situation | How it is used |
| --- | --- |
| Routine upkeep | Run it every few days, or when you have a spare moment, so the structure does not decay between features. |
| Before a big build | Point it at the spec (the goal of the coming generation) and ask "how can we make this change easy?" This is the most effective prompt for it. |
| Brownfield audit | Run it on a large, unstructured or [vibe-coded](https://www.aihero.dev/ai-coding-dictionary/vibe-coding) repo to find out what shape it is in. |
| Legacy test work | Use it to find the missing seams before you write tests against untestable code. |

Where it is confusable with siblings:

- To design one module you have already chosen, use [architect](../../../architect/SKILL.md) (Matt's [codebase-design](https://aihero.dev/skills-codebase-design)). This survey finds the module to work on, and architect is where you design it.
- For a whole effort too big to hold in one session, use the [wayfinding](../../playbooks/wayfinding.md) playbook (Matt's [wayfinder](https://aihero.dev/skills-wayfinder)).
- For "this specific thing is broken," use the [Bug fix](../../playbooks/bug-fix.md) playbook (Matt's [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs)). It sends you back here when the real finding is that there is no good seam to lock the bug down.

## Prerequisites

None to run it. If a glossary or decision records exist, it reads them and uses your domain's own nouns. A candidate then reads as "deepen the Order intake module," not "refactor the FooBarHandler."

It writes in two places. The report goes to `<tmpdir>/architecture-review-<timestamp>.html`, outside the repo. During the grilling loop it adds or sharpens terms in the glossary, and creates that file if it does not exist. It also offers to record a rejected candidate as a decision record, so a future run does not suggest it again.

## Depth, and the report that hunts for it

The survey rests on one idea: **depth**. A deep module puts a lot of behaviour behind a small, stable interface. A shallow module exposes its implementation through an interface nearly as wide as the code beneath it. The report looks for three forms of shallowness:

- Pure functions extracted only for testability, while the real bugs are in how callers use them (no **locality**).
- Modules that leak across their **seams**.
- A concept you cannot understand without opening five files.

For each one, it proposes the deepening that fixes it. Each candidate is a card with the files involved, the friction, a plain-English solution, the benefit in terms of **locality** and **leverage**, a before/after diagram, and a strength badge.

## Process

### 1. Explore

**Scope before you scan: YAGNI.** Deepening a module pays off by making future changes to it easier, so put extra weight on the parts of the codebase that have recently changed. Decide *where* to look before you look:

- If the owner named a direction (a module, a subsystem, a pain point), take it, and skip the inference below.
- Otherwise, walk back a good stretch of the commit history (`git log --oneline`) to find the codebase's hot spots, the files and areas that keep coming up, and let those paths pull your attention first. If the changes are scattered with no clear hot spot, widen the net.

Read the project's domain glossary and any decision records in the area you're touching first.

Then spawn a sub-agent with a fresh context window to walk the codebase: a read-only `zen:zen-agent` per zen's [Subagents](../../SKILL.md#subagents) section (on Pi, the harness's delegation tool if it has one, otherwise do the walk yourself, per [pi-tools](../pi-tools.md)). Don't follow rigid heuristics; explore organically and note where you experience friction:

- Where does understanding one concept require bouncing between many small modules?
- Where are modules **shallow**, with an interface nearly as complex as the implementation?
- Where have pure functions been extracted just for testability, but the real bugs hide in how they're called (no **locality**)?
- Where do tightly-coupled modules leak across their seams?
- Which parts of the codebase are untested, or hard to test through their current interface?

Apply the **deletion test** to anything you suspect is shallow: would deleting it concentrate complexity, or just move it? A "yes, concentrates" is the signal you want.

### 2. Present candidates as an HTML report

Write a self-contained HTML file to the OS temp directory so nothing lands in the repo. Resolve the temp dir from `$TMPDIR`, falling back to `/tmp` (or `%TEMP%` on Windows), and write to `<tmpdir>/architecture-review-<timestamp>.html` so each run gets a fresh file. Open it for the owner (`xdg-open <path>` on Linux, `open <path>` on macOS, `start <path>` on Windows) and tell them the absolute path.

The report uses **Tailwind via CDN** for layout and styling, and **Mermaid via CDN** for diagrams where a graph/flow/sequence reliably communicates the structure. Mix Mermaid with hand-crafted CSS/SVG visuals: use Mermaid when relationships are graph-shaped (call graphs, dependencies, sequences), and hand-built divs/SVG when you want something more editorial (mass diagrams, cross-sections, collapse animations). Each candidate gets a **before/after visualisation**. Be visual.

For each candidate, render a card with:

- **Files**: which files/modules are involved
- **Problem**: why the current architecture is causing friction
- **Solution**: plain English description of what would change
- **Benefits**: explained in terms of locality and leverage, and how tests would improve
- **Before / After diagram**: side-by-side, custom-drawn, illustrating the shallowness and the deepening
- **Recommendation strength**: one of `Strong`, `Worth exploring`, `Speculative`, rendered as a badge

| Badge | What it means for you |
| --- | --- |
| `Strong` | The deletion test passes clearly and the friction is real. Take these seriously. |
| `Worth exploring` | Plausible deepening, but the payoff depends on where the code is going next. |
| `Speculative` | Included for completeness. You can ignore most of these. |

End the report with a **Top recommendation** section: which candidate you'd tackle first and why.

**Use the glossary's vocabulary for the domain, and architect's vocabulary for the architecture.** If the glossary defines "Order," talk about "the Order intake module," not "the FooBarHandler," and not "the Order service."

**Decision-record conflicts**: if a candidate contradicts an existing ADR, only surface it when the friction is real enough to warrant revisiting the ADR. Mark it clearly in the card (e.g. a warning callout: _"contradicts ADR-0007, but worth reopening because…"_). Don't list every theoretical refactor an ADR forbids. Reopening means a new record that supersedes the old one; a decision record is never edited or deleted, per [Layout](../layout.md).

See [HTML-REPORT.md](HTML-REPORT.md) for the full HTML scaffold, diagram patterns, and styling guidance.

Do NOT propose interfaces yet. After the file is written, ask the owner: "Which of these would you like to explore?" Then stop. At that point the owner has decided nothing, and no code has changed.

### 3. Grilling loop

Once the owner picks a candidate, read the [grill](../../../grill/SKILL.md) skill and walk the decision tree with them: constraints, dependencies, the shape of the deepened module, what sits behind the seam, what tests survive. This is Frame grilling in rounds, before the one proposal; the output of that session is a decision, not a diff.

Side effects happen inline as decisions crystallize; read the [domain-modeling](../../../domain-modeling/SKILL.md) skill to keep the domain model current as you go:

- **Naming a deepened module after a concept not in the glossary?** Add the term to the glossary. Create the file lazily if it doesn't exist.
- **Sharpening a fuzzy term during the conversation?** Update the glossary right there.
- **Owner rejects the candidate with a load-bearing reason?** Offer a decision record, framed as: _"Want me to record this as an ADR so future architecture reviews don't re-suggest it?"_ Only offer when the reason would actually be needed by a future explorer to avoid re-suggesting the same thing; skip ephemeral reasons ("not worth it right now") and self-evident ones.
- **Want to explore alternative interfaces for the deepened module?** Read architect and use its [design-it-twice](../../../architect/references/DESIGN-IT-TWICE.md) parallel sub-agent pattern.

### 4. What happens after you pick one

When you pick a candidate, a [grilling](https://aihero.dev/skills-grilling) session starts on it. It covers the constraints, what goes behind the seam, which tests survive, and what the deepened interface should look like. In Matt's set, the normal flow then takes the decision into [to-spec](https://aihero.dev/skills-to-spec), then [to-tickets](https://aihero.dev/skills-to-tickets), then [implement](https://aihero.dev/skills-implement); zen's homes for those three are below.

From there the normal flow applies: the decision becomes the goal of a generation (Generation step 2, Frame), its plan follows the [refactor plan](plan.md), and the build runs the Refactoring playbook's steps. Use one candidate per session. Turn the rest into backlog notes with the **note** skill, which you can pick up separately later. Put the chosen improvement into a goal instead of going straight to implementation.

## Common questions

**It grilled me for an hour about one idea instead of showing me options. Can I turn that off?**

Yes. Say so when you invoke it ("don't grill me, just show the report"). This is the most common complaint about the skill. One user liked it as "a convenient way to get a thorough analysis of improvements," but after the grilling loop was added, found it "borderline unusable." In their sessions it proposed a single solution and then asked "10's or 100's of questions." The design intent is that the report comes first, and the grilling starts only on a candidate you chose. But weaker [models](https://www.aihero.dev/ai-coding-dictionary/model) skip straight to an interview about the first idea they had. Results in that thread vary a lot by model. It is an open issue, and the skill does not yet have a documented no-grill mode.

**The report opened as unstyled raw HTML with no diagrams. What happened?**

The report loads Tailwind and Mermaid from CDNs, so it needs network access when you open it. If something blocks those scripts, the page breaks with no error. In the reported case, a security hook required SRI hashes. The agent added them, but the CDN served different bytes to the browser than to the `curl` that computed the hash, so the browser blocked the script. Offline and locked-down environments have the same problem. The agent cannot see it, because it never renders the page. As a workaround, ask for inline CSS and hand-built SVG diagrams instead of the CDN setup. This is an open issue.

**It gave me twelve candidates. Do I work through them in the same session or start a new one?**

Use one candidate per session. If you work through several in one conversation, the context window fills with the report, the grilling, the domain-model edits and the code changes all at once. The report is only a temp file, so carry the candidate forward, not the file. Pick one, grill it, and take the decision into a generation's goal. Turn the rest into backlog notes (Matt's [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket)) that you can pick up separately later. Put the chosen improvement into a goal instead of going straight to implementation. People ask this often, and Matt's skill itself documents no workflow for it; [What happens after you pick one](#4-what-happens-after-you-pick-one) is zen's.

**How should I prompt it?**

Prompt it with the next thing you are building. If a big build is coming up, point it at the goal and ask "how can we make this change easy?" A run with no prompt looks for hot spots on its own. That is fine for routine upkeep, but a direction makes the report actionable.

**Does it work on a large legacy codebase?**

Partly. It works well on big existing codebases that lack consistent structure, and it is the recommended upkeep tool after any one-time structural setup. But users with out-of-control projects report it "helped a little but still doesn't seem to cut it." One developer with an eight-year-old legacy codebase reported that the model went in circles, though the same skill produces a clean graph on a tidy repo. There is no dedicated `/refactor` skill for that case yet; large or cross-cutting structural work belongs to the **figure-it-out** skill. If the codebase has no shared vocabulary, run [grill](../../../grill/SKILL.md) with docs (Matt's [grill-with-docs](https://aihero.dev/skills-grill-with-docs)) first to create one. That usually makes this survey's output much better.

**How is this different from architect?**

Architect's vocabulary (Matt's `/codebase-design`) is a reference, not a session driver, and this survey uses it (module, interface, depth, seam, adapter, leverage, locality). If you give a fresh agent the vocabulary alone as the task, it fails in a known way. It has no process of its own to follow, so the agent invents one, explores the code again, and runs for a very long time before it asks you anything. Run this survey, and let it use that one.

**Will it ever tell me the codebase is fine?**

Rarely, so know that before you start. The survey exists to output findings, so it tends to produce candidates instead of concluding that nothing is wrong. Use the strength badges to correct for this. If every candidate in a report is `Speculative`, the survey found nothing.

**Does it work in Pi or another harness?**

Matt's version, partly. Its exploration step names Claude Code's `Agent` tool with `subagent_type=Explore` directly. A [harness](https://www.aihero.dev/ai-coding-dictionary/harness) without that tool may skip the parallel exploration instead of using its own equivalent. The skill still runs, but the scan is less thorough. Someone has proposed a harness-neutral rewrite, but it is not merged. In zen the explorer is a read-only `zen:zen-agent`, which the [Pi mapping](../pi-tools.md) translates on Pi.

**How do I actually implement deep modules in TypeScript?**

Matt's skill does not ship a good answer. The survey tells you where a deepening belongs and what goes behind the seam. You must turn that into a package or directory structure yourself. People often ask for concrete file and module layouts for the principles; for TypeScript, the opt-in [deep-module setup](../../../typescript-best-practices/references/deep-modules.md) lays down `src/packages/<name>/` with dependency-cruiser rules.

## It's working if

- The candidates name your domain's concepts, not invented class names: "the Order intake module," not "the FooBarHandler."
- The candidates are in files you edited recently, not in parts of the repo nobody touches.
- No code changed during the run. The only new file is the HTML report in your temp directory.
- It stops after the report and asks which candidate you want. It does not continue on its own.
- Each card explains the payoff as locality or leverage, and says which tests get simpler, not just "this is cleaner."
- When you reject a candidate for a lasting reason, it offers to record a decision record, so the next run does not suggest it again.

## Where it fits

The survey is **periodic maintenance**. You run it every few days, outside any generation, to queue up work, not to do it. Its neighbours:

- [architect](../../../architect/SKILL.md) (Matt's [codebase-design](https://aihero.dev/skills-codebase-design)) owns the depth-and-seam vocabulary that every candidate uses.
- [grill](../../../grill/SKILL.md) (Matt's [grilling](https://aihero.dev/skills-grilling)) walks the decision tree after you choose a candidate.
- [domain-modeling](../../../domain-modeling/SKILL.md) (Matt's [domain-modeling](https://aihero.dev/skills-domain-modeling)) keeps `GLOSSARY.md` or the glossary home, and the ADRs, current as you make the decision.

Its output is an idea, which goes back into the main build flow at Frame, the second step of the [Generation](../../playbooks/generation.md) playbook (Matt's [grill-with-docs](https://aihero.dev/skills-grill-with-docs) or [to-spec](https://aihero.dev/skills-to-spec)). Its counterpart at the end of the main flow is the **reflect** skill (Matt's [retro](https://aihero.dev/skills-retro)). This survey improves the code the agent works in, and `reflect` improves the environment around it (checks, standards, steering files) after a build. For which skill fits a situation, **zen-help** is the router over the whole set, as [ask-matt](https://aihero.dev/skills-ask-matt) is in Matt's.
