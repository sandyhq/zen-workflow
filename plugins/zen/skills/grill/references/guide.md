# Grill: the guide

This page explains the [grill](../SKILL.md) skill to people: what each mode does, when to reach for it, how a round works, and what to do when a session goes wrong. The skill's own rules live in [SKILL.md](../SKILL.md).

Matt Pocock's set shipped this as four skills: `grilling` (the primitive), `grill-me` and `grill-with-docs` (its two user-invoked front doors) and the short-lived `batch-grill-me`. In zen they are one skill with modes, and its next step is zen's own: the shared understanding lands in `.work/goal.md` and the one proposal of a [generation](../../zen/playbooks/generation.md), where Matt's chain handed it to `to-spec`.

## What it does

### grilling

`grilling` is the interview loop that stress-tests a plan, a decision, or an idea before anyone acts on it. It maps the subject as a **design tree**: every decision branches into the decisions that hang off it, and interviews you branch by branch until no assumption stays unstated.

It does not ask one question at a time, and it does not ask everything at once. Each **round** asks the whole **frontier**: every decision whose prerequisites are already settled, and nothing else. Two questions never share a round if one depends on the other; a question that hinges on an answer still open belongs to a later round. Your answers settle decisions, the frontier moves outward, and the next round asks what that unblocked. Thirteen questions typically land in about three rounds rather than thirteen.

### grill-me

`grill-me` takes a **loose idea** and interviews you until you can commit to it. You do not need a worked-out plan to start, because the [session](https://www.aihero.dev/ai-coding-dictionary/session) exists to produce one. It asks in **rounds**. Each round is the whole **frontier**, which is every question whose prerequisites you have already settled. So it never asks you something that depends on an answer it hasn't heard yet.

It is **[stateless](https://www.aihero.dev/ai-coding-dictionary/stateless)**. It writes no files and leaves no workspace behind. The only result is a clearer version of the idea, in your own head.

### grill-with-docs

`grill-with-docs` interviews you about a plan or design until you and the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) share one understanding of it, and writes the vocabulary and the hard decisions into your repo while it does. It is the same interview grill-me runs (a round of questions, then wait, then the next round), pointed at a codebase.

It is **[stateful](https://www.aihero.dev/ai-coding-dictionary/stateful)**. Every other grilling mode leaves the [session](https://www.aihero.dev/ai-coding-dictionary/session) in your head; this one leaves files on disk. When a term resolves, the skill writes it to the glossary (`GLOSSARY.md`) at once, not in a batch at the end. When a decision passes three gates, the skill drafts it as an ADR (architecture decision record), a decision record. That is the whole difference, and it also causes most of the trouble people have with the mode. The artifacts are real files in a real repo, so they can be missing when you expected them, and they can drift when more than one person writes them.

## When to reach for it

### grilling

Type `/grill` (Matt's `/grilling`; `/skill:grill` on Pi), or the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) reaches for it on its own when a task fits. It is the only mode in the grilling family that is model-invoked, so you rarely type it. Usually a skill or playbook you *did* start runs it for you, above all [Generation](../../zen/playbooks/generation.md) step 2, Frame.

Typing `/grill` alone gets you the plain interview and nothing else. Where you want something more than that:

| What you have | Reach for |
| --- | --- |
| You aren't working in a working directory | grill-me: the same [session](https://www.aihero.dev/ai-coding-dictionary/session), under a name the agent will never fire by itself |
| You are in a working directory | grill-with-docs: the same session, and it writes `GLOSSARY.md` and ADRs as it goes, through [domain-modeling](../../domain-modeling/SKILL.md) |
| An effort too big to hold in one session | the [Wayfinding](../../zen/playbooks/wayfinding.md) playbook (Matt's wayfinder): it charts a map and runs grilling inside the decision tickets |
| A question that talking cannot settle: how something should look or feel | the [Prototype](../../zen/playbooks/prototype.md) playbook: build the throwaway version, then come back |
| A skill of your own that needs an interview | Invoke grilling from it (read `grill/SKILL.md` by path), rather than writing another interview |

### grill-me

You invoke this by typing `/grill me` (Matt's `/grill-me`); the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) won't reach for it on its own. Start it in a **fresh conversation**, not on top of a plan you already had an agent write.

Reach for it as soon as you have an idea worth taking seriously (a feature, a product direction, a business call, a piece of writing), and long before you have worked out what it involves. Vagueness is not a reason to wait, because the session exists to remove it. If you can already specify the thing precisely, you don't need to grill it.

Which of the three grilling modes you want depends on what is in front of you:

- **Anything, anywhere.** Use `grill-me`. It needs no repo and writes no files, and the subject doesn't have to be code.
- **A codebase to align against.** Use grill-with-docs. It is the same interview, but [stateful](https://www.aihero.dev/ai-coding-dictionary/stateful): it reads your code and keeps what it learns in `GLOSSARY.md` and ADRs.
- **Too big for one session.** Use the [Wayfinding](../../zen/playbooks/wayfinding.md) playbook (wayfinder). It charts the effort as a map and runs grilling sessions inside it.

Leave [plan mode](https://www.aihero.dev/ai-coding-dictionary/agent-mode) off. Plan mode makes the agent hurry to produce a plan, when you want it to keep asking questions.

### grill-with-docs

You invoke this by typing `/grill docs` (Matt's `/grill-with-docs`), and the agent won't reach for it on its own.

Reach for it at the start of a change, in a repo, when the plan is still fuzzy and the words for the thing are not settled yet. It is the single-session tool. In zen that start is Frame, Generation step 2. Which grilling mode you want depends on what is in front of you:

| What you have | Reach for |
| --- | --- |
| You aren't working in a working directory at all | grill-me |
| A repo, and a change you can settle in one session | `grill-with-docs` |
| An effort too big to hold in one session (a greenfield build, a large feature) | the [Wayfinding](../../zen/playbooks/wayfinding.md) playbook (wayfinder) |
| A repo with no domain docs at all, and no particular feature in mind | `grill-with-docs`, aimed at the repo rather than a change |
| A decision blocked on knowledge in someone else's head | [to-questionnaire](../../to-questionnaire/SKILL.md) |

The wayfinder split comes down to session count: `/grill docs` (Matt's `/grill-with-docs`) for single-session planning, the Wayfinding playbook (via `/zen`; Matt's `/wayfinder`) for multi-session planning.

**Prerequisites.** The mode writes into your repo, so you need to be somewhere it is safe to write: in zen, the generation's branch, which Frame creates before it grills. Resolved terms go to the glossary, a `GLOSSARY.md` at the root, or to the `GLOSSARY.md` of the context the term belongs to, if a `GLOSSARY-MAP.md` at the root marks the repo as multi-context; [domain-modeling](../../domain-modeling/SKILL.md) says how zen's [Layout](../../zen/references/layout.md) places them. Decisions go to the repo's decisions home (`docs/decisions/` by default in zen, `docs/adr/` in Matt's set and in a repo that already has it). The skill creates both only when it needs them. Nothing exists until the first term or decision is settled, so you set up nothing in advance.

In Matt's set the mode also needed two other skills present, because its own `SKILL.md` was one line that delegated to them: grilling supplied the interview, and domain-modeling supplied the writing. Installing `grill-with-docs` alone got you a skill that did not work. In zen the interview is part of this skill, and the mode reads [domain-modeling](../../domain-modeling/SKILL.md) by path, so both ship together.

## The round, the frontier, and who decides

The skill rests on three ideas.

The **design tree** is the model of the subject: decisions with decisions hanging off them. The **frontier** is the set of decisions whose prerequisites are all settled: the only questions the agent can ask yet. A **round** is one frontier, asked in full and answered in full.

Inside a round, every question has a fixed format: numbered and titled behind a `❓`, then the body, then the agent's recommended answer alone on a `➡️` line. This format lets you answer a round by number ("1 yes, 2 the second option, 3 no, here's why") instead of by quoting questions back. The format has one known problem. The recommendation sometimes argues *against* the question as it was worded, so agreeing with the recommendation means answering "no" to the question. When that happens, answer the recommendation and say so. The skill's rule that each question is worded so "yes" accepts the recommendation exists to prevent it.

The other half of the design is the split between facts and decisions. Facts are the skill's own job. When a frontier question needs something the [environment](https://www.aihero.dev/ai-coding-dictionary/environment) can settle, the agent dispatches a [sub-agent](https://www.aihero.dev/ai-coding-dictionary/subagent) to find out rather than asking you. The round does not wait for that research; only the questions that depend on it wait. Decisions are yours, and the agent must wait for them. An agent running `grilling` that answers its own decisions has broken the skill. The session ends when the frontier is empty. The agent then waits for you to confirm a shared understanding before it acts on what you agreed; in a generation, your yes to the proposal is that confirmation.

The frontier has one limit. The agent chooses it by judgement; it does not compute it from a graph. So it can put two questions in one round and only later find that one answer should have changed the other. The only guard is to tell it. That reopens the affected branch in the next round.

## It's a conversation, not an interview

The skill asks the questions, but **you** own the scope. People often miss this. It is the difference between a session that turns an idea into decisions and one that produces confident nonsense.

The failure mode is **passivity**: answering "agreed, agreed, agreed" for forty questions and coming out with a plan the agent wrote and you nodded at. It feels productive because it was long. But you decided nothing, and the result looks more certain than it is.

Being active means steering. Push back on a question that is less detailed than you need. Say when the scope is drifting. Answer "I don't know" and mean it. This skill helps an engineer and does not replace one. The quality of the result depends on the quality of your answers, not on the number of questions.

The opposite error is real but rarer: staying in the interview so long you never reach code.

## Grillable and ungrillable

Some questions can be answered by talking. Others can't, and no amount of grilling will get you there.

"One long form or three pages?" and "how should this interaction feel?" are **ungrillable**. You need something to react to before you can answer them. When you hit one, stop grilling. Build the throwaway version with the [Prototype](../../zen/playbooks/prototype.md) playbook, look at it, then come back and answer in one line.

Sessions grow too long when you try to talk through an ungrillable question. The agent keeps rephrasing, you keep guessing, and the scope grows with the uncertainty.

## The paper trail

Three things come out of a grill-with-docs session, and they are not equal.

| What resolved | Where it lands |
| --- | --- |
| A term: the project's own word for a thing | `GLOSSARY.md`, inline, the moment it resolves |
| A decision that is hard to reverse, surprising without context, and a real trade-off | An ADR in the decisions home, shown to you as a diff in the proposal |
| Everything else you decided | The conversation, and in zen also `.work/goal.md`: its promises, Not doing and plan |

That third row is the one that catches people out. `GLOSSARY.md` is only a glossary. It holds no implementation details, no [spec](https://www.aihero.dev/ai-coding-dictionary/spec), and no scratch notes. An ADR needs all three conditions at once, so most decisions do not qualify and most sessions produce none. A session that yields a sharper glossary and zero ADRs is working as designed, but it means most of what you agreed exists only in the [context window](https://www.aihero.dev/ai-coding-dictionary/context-window) you agreed it in. Hand that same conversation to to-spec rather than [clearing](https://www.aihero.dev/ai-coding-dictionary/clearing) it: in zen, Frame writes it into `.work/goal.md` in the same session, before the proposal.

The glossary is the main output. This mode builds domain language: the project's own words, agreed once, so you, the agent and your colleagues do not have to work them out again. Not everyone agrees that this improves agent performance. The strongest objection is that a term and its plain-English expansion get the same result from the [model](https://www.aihero.dev/ai-coding-dictionary/model), and that the vocabulary mainly shortens communication between the people who share it. On that view the glossary is still valuable, but the value goes to the people.

## What lives here, and what lived in the wrappers

In Matt's set the grilling page covered the mechanism, and the wrapper skills' pages answered the questions people ask most often. Here they are one page:

| Question | Where it is answered |
| --- | --- |
| The tree, the frontier, rounds, the question format, facts vs decisions | [The round, the frontier, and who decides](#the-round-the-frontier-and-who-decides), and the skill itself |
| How long a session should run, what to do with a question you can't answer by talking, how to avoid nodding along | [It's a conversation, not an interview](#its-a-conversation-not-an-interview), [Grillable and ungrillable](#grillable-and-ungrillable), Common questions |
| What gets written to `GLOSSARY.md`, what becomes an ADR | [The paper trail](#the-paper-trail), and [domain-modeling](../../domain-modeling/SKILL.md) |

## Common questions

**Can I go back to one question at a time?**
Yes, and a large part of the audience does. Add this to your global instructions file (`AGENTS.md`, or `CLAUDE.md` on Claude Code):

```
When grilling, ask one question at a time.
```

Not everyone prefers the round-based default. Users who read slowly, who work in a second language, or who use the sequential format to help them focus report that one question at a time works better for them. The opt-out is a supported setting, not a workaround.

**Where did `/batch-grill-me` go?**
Into this skill. Round-based questioning shipped briefly as a separate skill, then moved into `grilling` itself, so everything built on the primitive (`grill-me`, `grill-with-docs`, Triage, Wayfinding) got it at once. There is no `batch-grill-me` to install, and no separate sequential skill either; `/grill` (Matt's `/batch-grill-me`) runs the round-based default, and the instructions-file line above is the way back to one-at-a-time.

**Asking a whole round at once must lose the questions my earlier answers would have raised. Doesn't it?**
This is the most common objection to rounds, and the frontier answers it. A round only contains questions that do not depend on each other, so no answer in a round can invalidate another question in that round. Your answers still change what comes after them, because the agent works out each next round from scratch. You do lose something, but less than "all questions at once" implies. See the frontier's limit above.

**How many questions should I expect, and how do I know when it ends?**
Count rounds, not questions. Forty-six questions across four rounds is an ordinary session. It ends when the frontier is empty: it has visited every branch, and nothing is left as an unstated assumption.

**It asked me two hundred questions. What went wrong?**
Usually the scope was too large. Ask the agent to break the work into smaller pieces first, then grill each one. Very long sessions also drift into the **[dumb zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone)**, where the [context window](https://www.aihero.dev/ai-coding-dictionary/context-window) is full enough that the questions get worse.

**Can I cap the number of questions?**
No, and a cap is out of scope on purpose. Some plans need three questions and some need fifty; a fixed ceiling either truncates the hard case or feels arbitrary on the easy one. The intended control is plain language. Tell it to wrap up, or stop and accept the plan where it stands. If a session is running very long, the cause is usually that the scope was too big; break the work up and grill the pieces.

**What if I genuinely don't know the answer?**
Say so. "I don't know" is a real answer, and a question you can't answer is usually a sign to prototype rather than to guess.

**It ran out of questions and started building.**
The confirmation gate exists for this. The skill is finished when you say the understanding is shared, not when the frontier empties; in a generation, when you say yes to the proposal. Weaker and faster [models](https://www.aihero.dev/ai-coding-dictionary/model) still skip the gate. Users report this most often on lower-effort or non-frontier models, which collapse "interview until shared understanding" into a couple of questions and an outline. If yours does it, the reliable fix is a line in your own `AGENTS.md` or `CLAUDE.md` telling the agent not to implement without permission. zen's [Autonomy](../../zen/references/autonomy.md) section already says planned work waits for the proposal's answer.

**It answered its own questions instead of asking me.**
That is a bug in the run, and it is the reason the skill's text separates facts from decisions. It happens most when another skill runs `grilling` to resolve a ticket, and the agent takes that task as permission to keep moving. The same constraint is why there is no async mode. People have asked for a variant that reads a GitHub issue and posts one consolidated decision memo, and that is a different skill, because a grilling session that nobody answers has produced the agent's opinion rather than yours. For questions only someone else can answer, zen has [to-questionnaire](../../to-questionnaire/SKILL.md).

**Do I start a fresh session before writing the spec?**
No. The value of the session is the [context](https://www.aihero.dev/ai-coding-dictionary/context) you just built. Hand the same conversation straight to to-spec: in zen, Frame writes `.work/goal.md` in the same session.

**Does the model matter?**
More than for most skills. Grilling depends on the [model](https://www.aihero.dev/ai-coding-dictionary/model)'s own knowledge of how systems break, so use your best one. Implementation mostly follows context, so a cheaper model is fine there.

**I installed `grill-me` on its own and nothing happens.**
In Matt's set, `grill-me` was a one-line skill whose whole body was "run a `/grilling` session", so it needed that skill installed too. The same was true of `grill-with-docs`, which additionally needed [domain-modeling](../../domain-modeling/SKILL.md). Installing the whole set avoided the problem; installing selectively meant installing the primitives as well. In zen, grill-me is a mode of this skill, and grill-with-docs needs domain-modeling, which ships in the same package.

**`grill-with-docs` ran, but it never loaded `grilling`.**
This is a real bug, still unfixed, and users report it across [harnesses](https://www.aihero.dev/ai-coding-dictionary/harness) and models. A skill that names another skill does not reliably cause that skill to load, and `grill-with-docs` named two. The sign is a session that asks everything at once with no recommendations. That means the model is improvising an interview rather than running this one. Asking the agent directly whether it loaded `grilling` and `domain-modeling` usually recovers it. In zen the interview is in the same file as the mode, so only domain-modeling can go missing, and the skill tells the agent to read it by path.

**It ran, but no `GLOSSARY.md` and no ADRs appeared.**
There are two known causes. The first is that nothing qualified. ADRs need all three gates, and a session about a change with no new vocabulary has nothing to write. The second is a real bug. When the skill runs inside another orchestration layer (a spec-driven-development wrapper, a multi-agent framework, a rule that invokes it as a step in someone else's pipeline), users report that the file-writing half silently does not happen, while the interview still runs. The bug is filed and unfixed. If you are in that setup, check the working directory before you trust the session's output.

**It asked everything at once, with no recommendations, and never mentioned `GLOSSARY.md`.**
That is the skill failing to load its two dependencies. Because Matt's `SKILL.md` was a one-line delegation, an agent that does not pick up grilling and [domain-modeling](../../domain-modeling/SKILL.md) guesses at what grilling means, and you get every question at once with no structure. Partial loading is more confusing. `grilling` loads, `domain-modeling` does not, and you get a good interview with no paper trail. How often it happens depends on the model and the [effort](https://www.aihero.dev/ai-coding-dictionary/effort) level, and it is the most reported problem with this skill. If you suspect it, ask the agent directly which skills it loaded.

**Where did all my other decisions go?**
Into the conversation only, in Matt's set. This is the most serious open complaint about the skill. The glossary is not a spec, most answers do not earn an ADR, and no record links each resolved answer to a spec, a ticket and a test. Later steps soften precise answers (ordering guarantees, negative requirements, numeric defaults) into weaker prose, and the result can look complete while missing the thing you decided. For now, keep the session and feed it straight to to-spec. Then re-read the spec against your own answers rather than assuming it captured them. In zen, Frame writes each answer into `.work/goal.md` as it settles: an outcome becomes a promise with the check that tests it, so the answer, the spec and the test are one line, and the proposal shows you every one of them before the build.

**Should I use this or Wayfinding (via `/zen`; Matt's `/wayfinder`)?**
Scope decides it. Use this for anything you can settle in one session; use the [Wayfinding](../../zen/playbooks/wayfinding.md) playbook when the effort is too big to hold in one, and it charts the work as a map of decision [tickets](https://www.aihero.dev/ai-coding-dictionary/ticket) first. Wayfinder is slower and denser, and reaching for it on a well-scoped feature is the common mistake. It does not replace this skill, and it can start a grilling session for the parts of the map that suit one.

**Can I point it at an existing repo that has no docs at all?**
Yes. This is the right skill for a codebase with no ADRs, no domain language and no design principles: invoke it and say "help me document my repo". In zen that is the generation [Layout](../../zen/references/layout.md) describes under "Starting without these homes". Users often pair it with the [Refactoring](../../zen/playbooks/refactoring.md) playbook (improve-codebase-architecture) for building or repairing a `GLOSSARY.md`. Expect to steer it. It reads code and asks you about what it finds, and you decide which of the words already in the codebase are the right ones.

**What should I do when the session ends?**
The skill's closing message is often open-ended, which is a known problem. In the main flow the answer is to-spec, in the same conversation; in zen, Frame turns the session into `.work/goal.md` and sends the one proposal. If the change is small enough to build immediately, go straight to implement instead: in zen, the [light path](../../zen/playbooks/generation.md#light-path), or the [Feature](../../zen/playbooks/feature.md) playbook when the work is not planned.

**Why is it called that?**
Nobody is happy with the name. There was an open suggestion to rename it `grill-domain-model`, which describes the behaviour more accurately. If a rename ever lands upstream, Matt's docs page moves with it and the URL changes. In zen the skill is `grill` and grill-with-docs is the name of its mode.

## It's working if

For every mode:

- A round arrives as a numbered list, each question with its recommendation on a separate `➡️` line, and you can answer the whole round by number.
- Nothing in a round needs another question in the same round answered first.
- Later rounds ask things the first round could not have asked.
- It goes and looks facts up (reading files, dispatching a sub-agent) rather than asking you something it could have found out.
- Research running in the background does not stall the round; only the questions that depend on it wait.
- It stops at the end and asks you to confirm the understanding is shared, instead of starting work.
- Question count stays high while round count stays low.

For grill-me, about you:

- You disagree with something. A session with no pushback from you is a session you didn't need.
- Questions arrive in a few rounds, not one at a time for a long time, and later rounds clearly build on what you said earlier.
- You end up somewhere you didn't expect, because a question showed you a decision you had been making without noticing.
- At the end you could defend each choice to someone who wasn't there.

For grill-with-docs:

- `GLOSSARY.md` changes *during* the session, term by term, rather than appearing in one lump at the end.
- The glossary reads as pure vocabulary (your project's words with tight definitions) and contains no implementation detail or spec-like prose.
- Questions the codebase can answer get answered by reading the codebase, not asked of you.
- You get few or no ADRs, and the ones you get are decisions you would be annoyed to have to argue again.
- It challenges a word you used because your existing glossary defines it differently.

## Where it fits

`grilling` is a **primitive**, not a step you schedule: the single source of truth for the interview technique, kept in one place so every skill that needs an interview reaches for it instead of inventing one. grill-me and grill-with-docs are its two user-invoked front doors, and `grill-with-docs` is where the main build chain begins, ahead of to-spec. The [Wayfinding](../../zen/playbooks/wayfinding.md) playbook (wayfinder) runs it to resolve decision tickets, the [Triage](../../zen/playbooks/triage.md) playbook (triage) to grill a vague report into a workable one, and the [Refactoring](../../zen/playbooks/refactoring.md) playbook (improve-codebase-architecture) to walk the tree once you have picked a candidate to deepen. When you are unsure which entry point fits, [zen-help](../../zen-help/SKILL.md) (ask-matt) routes you.

In zen, `grill-with-docs` is the head of the main build chain, run inside one [generation](../../zen/playbooks/generation.md):

```txt
grill-with-docs (Frame) → goal.md (to-spec) → plan steps (to-tickets) → Build (implement) → Review (code-review) → Close (retro)
```

It comes before anything is written down as a spec. It produces the shared understanding and settled vocabulary that the goal's promises, Matt's to-spec, then synthesise without interviewing you again. Its close neighbours are grill-me, the same interview with no repo and no files, and [domain-modeling](../../domain-modeling/SKILL.md), the glossary-and-ADR discipline it drives; both use the grilling primitive for the interview. Upstream of it, the [Wayfinding](../../zen/playbooks/wayfinding.md) playbook (wayfinder) charts efforts too large for one session and can hand parts of the map back down to it. When you're unsure which skill or flow fits, [zen-help](../../zen-help/SKILL.md) (ask-matt) routes you.

`grill-me` is a **standalone you can run anywhere, on anything**. Because it is stateless, it is portable. It needs no repo, workspace, or setup, and does not assume the idea is about software. People use it for business decisions, for writing, and for what to do next: anything they cannot think through clearly on their own.

Portability is the only difference from grill-with-docs. That mode runs the same interview, but reads a codebase to align against and records what it learns as `GLOSSARY.md` and ADRs. Both use the grilling interview underneath. `grill-me` is the user-invoked entry point that keeps no state.

If what you grilled does turn out to be software, you can hand the same conversation to to-spec and carry on into the build flow (an option, not the point of the mode): in zen, a [generation](../../zen/playbooks/generation.md) starting at Frame. When you're unsure which flow fits, [zen-help](../../zen-help/SKILL.md) (ask-matt) routes you.
