# Clarify

## Purpose
Drive every `[NEEDS CLARIFICATION]` marker in the spec to zero through structured, one-at-a-time
questions — before any technical planning starts. Clarifying after `plan` is expensive because it
invalidates downstream decisions; clarifying now is cheap.

## Input
{{ARGS}}

## Process
1. Load `specs/<NNN-feature-slug>/spec.md`. If it does not exist, stop and say so — `clarify` cannot
   run before `specify`.
2. Extract every `[NEEDS CLARIFICATION: ...]` marker plus any ambiguity you notice even if it
   wasn't flagged (conflicting scenarios, undefined terms, unstated limits).
3. Ask questions **one at a time**, in priority order (blocking/high-impact first). For each
   question, prefer a small multiple-choice set over an open-ended prompt when the space of
   reasonable answers is enumerable — it's faster for the user to answer and easier to record.
4. After each answer, immediately fold it back into `spec.md` in place of the marker it resolved
   (don't batch edits to the end) and append a dated entry to a `## Clarifications` section.
5. Stop when there are no remaining markers and no ambiguity you'd hesitate to build against.

## Output
Update `specs/<NNN-feature-slug>/spec.md` in place:

```markdown
## Clarifications

### YYYY-MM-DD
- Q: <question> → A: <answer>
```

Remove each resolved `[NEEDS CLARIFICATION: ...]` marker from the body and replace it with the
resolved behavior, cross-referencing the clarification entry if useful.

## Guardrail
Never invent an answer to a `[NEEDS CLARIFICATION]` marker on the user's behalf. If the user is
unavailable, leave the marker in place rather than guessing — a wrong guess compounds through
`plan` and `tasks`.
