# Tasks

## Purpose
Break the approved plan into small, ordered, independently-verifiable tasks that can be executed
(by a human or by `implement`) one at a time, with clear dependencies between them.

## Input
{{ARGS}}

## Process
1. Load `specs/<NNN-feature-slug>/plan.md`. Refuse to break down a plan that still has unresolved
   trade-offs or constitution conflicts noted in it.
2. Decompose the plan into tasks such that each task:
   - Produces a reviewable unit of change (roughly one commit's worth of work).
   - States its dependencies on other tasks by ID, so independent tasks can be parallelized.
   - Has an explicit, checkable definition of done (a test to pass, a behavior to observe).
3. Order tasks so that foundational/shared pieces (data model, shared utilities, contracts) come
   before the features that consume them, and that tests for a behavior are introduced no later
   than the task that implements it.
4. Keep tasks small enough that a failed task is cheap to redo — if a task description needs
   "and" more than once, consider splitting it.

## Output
Write the result to `specs/<NNN-feature-slug>/tasks.md`:

```markdown
# Tasks: <feature name>

- [ ] T001 — <task> (depends on: none) — done when: <check>
- [ ] T002 — <task> (depends on: T001) — done when: <check>
```

## Guardrail
Do not include tasks that aren't traceable back to a scenario in `spec.md` or a decision in
`plan.md` — untraceable tasks are scope creep and belong in a separate proposal.
