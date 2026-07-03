# Plan

## Purpose
Decide the technical HOW: architecture, stack, data model, module boundaries, and contracts
needed to satisfy the spec — now that WHAT and WHY are settled and clarified. This is the first
phase where implementation detail is appropriate.

## Input
{{ARGS}}

## Process
1. Load `.specify/memory/constitution.md` and `specs/<NNN-feature-slug>/spec.md`. Refuse to plan
   against a spec with open `[NEEDS CLARIFICATION]` markers.
2. Survey the existing codebase for patterns, utilities, and architecture already in place —
   prefer reusing and extending over introducing a parallel approach. Note what you found and
   why you're reusing or deliberately diverging from it.
3. Decide, and justify in one or two sentences each:
   - Architecture / component boundaries for this feature.
   - Data model changes, if any (new fields, migrations, storage implications).
   - External contracts (API shapes, CLI flags, file formats) this feature introduces or changes.
   - Key trade-offs considered and why the chosen option won, when more than one was viable.
4. Flag anything that contradicts a constitution principle explicitly — do not silently pick the
   convenient option.
5. Do not write task-level steps here; that's `tasks`. Stay at the level of decisions a reviewer
   needs to approve before task breakdown starts.

## Output
Write the result to `specs/<NNN-feature-slug>/plan.md`:

```markdown
# Technical Plan: <feature name>

## Architecture
...

## Data Model
...

## Contracts
...

## Alternatives Considered
- Option — why rejected
```

## Guardrail
If a decision here depends on an unanswered product question, that's a spec gap, not a planning
detail to paper over — send it back to `clarify` rather than assuming an answer.
