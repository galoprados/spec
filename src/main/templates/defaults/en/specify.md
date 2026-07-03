# Specify

## Purpose
Capture WHAT the feature must do and WHY it matters, from the user's and business's perspective.
No technology, framework, architecture, or data-model decisions belong here — those are the
`plan` phase's job. A spec should be reviewable by a non-engineer.

## Input
{{ARGS}}

## Process
1. Read `.specify/memory/constitution.md` if it exists; do not propose behavior that violates a
   stated principle.
2. Restate the feature request in your own words as a one-paragraph problem statement: who has
   the problem, what they currently do instead, and what changes once this ships.
3. Enumerate concrete user scenarios as Given/When/Then acceptance criteria. Each scenario must be
   independently testable.
4. List explicit **out-of-scope** items — things a reader might assume are included but are not.
5. Mark every open question you cannot answer from the input as `[NEEDS CLARIFICATION: ...]`
   inline, rather than guessing. The `clarify` phase exists specifically to resolve these.
6. Assign a short feature slug (kebab-case, e.g. `023-export-to-csv`) used for the output path.

## Output
Write the result to `specs/<NNN-feature-slug>/spec.md` using this skeleton:

```markdown
# Feature: <name>

## Problem Statement
...

## Scenarios
1. Given ... When ... Then ...

## Out of Scope
- ...

## Open Questions
- [NEEDS CLARIFICATION: ...]
```

## Guardrail
If the number of `[NEEDS CLARIFICATION]` markers is non-trivial, stop and hand off to `clarify`
before anyone starts `plan`. A spec full of unresolved markers is not ready for planning.
