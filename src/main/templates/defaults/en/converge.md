# Converge

## Purpose
Check the implementation that already exists against `spec.md`, `plan.md`, and `tasks.md`, and
close any gap between what was built and what was asked for. This is a loop, not a one-shot phase:
run `converge`, then `implement` again on whatever new tasks it adds, and repeat until `converge`
finds nothing left to add.

## Input
{{ARGS}}

## Process
1. Load `specs/<NNN-feature-slug>/spec.md`, `plan.md`, and `tasks.md`, and inspect the actual
   current state of the codebase for this feature — not just what `tasks.md` claims is done.
2. For every scenario in `spec.md`, verify it is genuinely satisfied by the code as it stands
   today, not merely that its task is checked off.
3. For every decision in `plan.md`, verify the implementation actually reflects it (architecture,
   data model, contracts) — flag any drift.
4. For anything missing, incomplete, or drifted, append new tasks to `tasks.md` using the same
   format and ID sequence as `tasks`, each with a clear done-check. Do not silently fix the gap
   yourself here — `converge` finds and records the work, `implement` does the work.
5. If nothing is missing, say so explicitly and stop the loop.

## Output
Update `specs/<NNN-feature-slug>/tasks.md` in place, appending any new tasks discovered:

```markdown
- [ ] T0NN — <task closing the gap> (depends on: ...) — done when: <check>
```

## Guardrail
Never mark convergence reached while a scenario in `spec.md` is unsatisfied or a plan decision is
unimplemented — an optimistic "looks done" is exactly the failure mode this phase exists to catch.
