Start here: `docs/WHERE-WE-LEFT-OFF.md` (state, decisions index, next steps). Update it at the end of every round of work.

# Wandercast — project rules

## Where knowledge lives

- `docs/design/<feature>.md`: why. The numbered decisions table, rejected options, the user's words, and Pending. Format: `docs/design/unesco-heritage.md`.
- `docs/specs/<feature>.md`: what it does, for features complex enough to need it. Otherwise the README section is the spec.
- `docs/WHERE-WE-LEFT-OFF.md`: the current state, recently shipped, and the cross-feature decisions table. It links to the design docs and doesn't repeat them.
- `~/.claude/runbooks/wandercast.md`: how to run, test and import, and API budget gotchas.
- A design decision goes into its design doc **in the same change** that makes it, including options the user turned down. Memory files only point to design docs; they never hold the decision itself.

## Model roles

This overrides the global "Model Delegation" rule:

- **Plan with Opus.** Design, architecture, specs, implementation plans and reviewing delegated work happen in the main Opus session.
- **Execute with Sonnet.** Hand each agreed implementation step (coding, debugging, tests) to a subagent with `model: "sonnet"`, with a brief covering the files, the plan step, and what "done" looks like.
- **Research with Haiku.** Codebase searches, doc and API lookups, and web research go to a subagent with `model: "haiku"`.
- Opus reviews Sonnet's and Haiku's output before it's integrated or reported.
