# Agent Guide

This repository is designed for humans and multiple coding agents to work on it concurrently.
Every agent must treat the shared worktree and repository history as shared resources.

## Before Editing

- Always read `README.md` before starting any task, even when the task appears unrelated.
- Also read `Cabinet.md` before starting a task that may affect cabinet requirements,
  product behavior, or modeling terminology.
- Read the relevant source, tests, and nearby documentation before changing code.
- Inspect `git status --short` and preserve existing user or agent changes.
- Do not revert, overwrite, rebase, or reset work you did not create.
- State or record the files and behavior you own before starting a task when coordinating
  with other agents.
- Keep changes narrow. Do not mix an unrelated cleanup or refactor into a requested fix.

## Requirement-File Changes

- Before modifying `README.md` or `Cabinet.md`, compare the proposed change against every
  applicable requirement in both files.
- If a change would contradict, weaken, or conflict with another stated requirement,
  stop and ask the user clarifying questions before editing. Do not silently resolve the
  conflict or assume which requirement should take precedence.
- When the user authorizes the change, explicitly identify the conflicting requirements
  and document the resolution in the edited requirement file.

## Parallel-Work Rules

- Multiple agents may edit different, non-overlapping files at the same time.
- Do not edit a file another active agent owns unless that agent explicitly transfers
  ownership or the user coordinates the conflict.
- Avoid broad searches or edits that can race with an active agent's work.
- Prefer adding or updating tests in files adjacent to the behavior being changed.
- If two required changes touch the same file, serialize them or make one agent the
  owner of that file.
- Never use `git reset --hard`, `git clean`, `git checkout --`, or destructive rebases
  to resolve a conflict.
- If concurrent changes produce a conflict, stop and report the exact conflicting files
  and changes rather than guessing which work should win.

## Repository Overview

- The frontend is TypeScript/React with Three.js and Vite.
- Frontend entry points and styles are under `app/`, `src/`, and `styles/`.
- Shared project and model behavior is represented by JSON in `jobs/`.
- Python server/storage code is under `server/`; Python tests are under `tests/`.
- Static wireframes are under `wireframes/`.
- The application is local-first and uses Git-friendly, structured project data.

## Validation

Run the smallest relevant checks first:

- Frontend change: `npm run build:model`
- Python change: `python -m unittest discover -s tests`
- Documentation-only change: no validation is required unless repository tooling says
  otherwise.

Run additional tests when the change affects shared persistence, model generation,
serialization, or behavior used across multiple screens.

## Change and Commit Expectations

- Follow existing naming, formatting, and architecture patterns.
- Preserve backward compatibility for saved project JSON when practical.
- Update directly related tests and documentation.
- Never commit secrets or generated credentials.
- Do not claim a test or build passed unless it was actually run.
- If validation is blocked, report the command, error, and affected scope clearly.

## Completion

Before finishing, inspect the final diff and verify that:

- Only intended files changed.
- Concurrent or pre-existing changes were not modified.
- Relevant tests/builds pass.
- Any unresolved limitation or conflict is called out explicitly.
