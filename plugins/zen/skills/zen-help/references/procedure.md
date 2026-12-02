# Zen help: procedure

## Step 1: Find out what they need

Infer the need from the message and the conversation. A named situation, such as "which skill reviews a PR?", goes straight to its section. If the need is still unclear, ask one multiple-choice question with these options, then answer only the section they pick:

- Get set up
- Start a task with `/zen`
- Pick a skill for a situation
- Fix a run that went wrong
- Make zen my own

Check the state that changes the answer, and mention it only when it does:

- For model or routing questions, identify the runtime and installation type, then read [`zen-setup`](../../zen-setup/references/runtimes.md) for the sheet's location and how that runtime loads it. Check that configuration before saying whether defaults or overrides apply.
- No project `verify` or `verify-*` skill or other app harness means agents have no scripted way to drive the app. Mention `/create-verification-skill` when the question is about verifying a change works.
- No formal verification skill in the project means no property is checked past what tests reach. Mention `/create-formal-verification-skill` when the question is about a race, an invariant, or another case tests rarely hit. When one exists and the code it covers changed after the commit it records as last in sync, mention `/maintain-formal-verification-skill` if the question touches that code.

When the model sheet is missing and it matters, ask whether the owner wants to pick a model for each role and a default effort now. It matters when the owner is new, the question is about setup or cost, or the answer depends on which models run. Ask at most once per chat. If the need is also unclear, ask both questions together. Offer two choices:

- Now: give them `/zen-setup` to type, and answer their question too.
- Later: answer their question, and add one line saying every role keeps its default model until they run `/zen-setup`.

## Step 2: Answer from its section

Answer from the section of [the map](answers.md) they picked or the message names. For a name from Matt Pocock's skills, [Matt's skill names](matts-skill-names.md) gives its zen home.
