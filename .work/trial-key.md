# Cold-reader trial: answer key (promise 7)

Written and committed before any content page exists. A fresh agent reads only the built site (no repository, no .work/) and answers each question in two or three sentences. An answer counts as right when it states every point listed. Pass: at least 8 of 10.

1. "I want to fix a small bug in one function. Do I need a full generation?" — No. Work that isn't planned work goes straight to the Bug fix playbook. Small planned work that fits one commit takes the light path: a proposal and a result in the chat, without a goal file.
2. "How many times do I have to approve during one goal?" — Twice: the proposal and the result. A promise changed after the first yes needs one more yes, to that change.
3. "When is a goal done?" — When every promise's check passes on a clean checkout of HEAD (generation.mjs check), and you said yes to the result, which accepts the owner: promises.
4. "My session died in the middle of a build. How do I continue?" — Start a new session on the branch and run /zen (or generation.mjs status). The state is in the committed .work/goal.md, whose "Where it stands" says where to resume.
5. "Claude wrote the change. Who reviews it?" — A model of another family, such as GPT, once over the whole branch at the review step, on two axes: Standards and Spec. If no other family can run, the review is recorded as blocked.
6. "While building I found an unrelated problem. What do I do with it?" — File it as a backlog note (.work/backlog/<slug>.md, through the note skill) rather than widening the goal.
7. "When do I use /how and when /why?" — /how explains how something works now (runtime flow, architecture, where code lives); /why explains why it is that way (decisions, history, trade-offs).
8. "How do I install zen in Claude Code?" — As a plugin: add the zen repository as a plugin marketplace and install the zen plugin (the commands on the Claude Code quick start).
9. "A plan step needs me to log into a console. What happens to the rest of the work?" — It is a HITL step: it stays open for you (the wizard skill can guide you) while the independent AFK steps go on.
10. "Do I need an issue tracker to use zen?" — No. The committed files in .work/ are the source of truth; a tracker is an optional mirror, set up with /zen-setup.
