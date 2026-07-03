# Implement

## Purpose
Execute the tasks in `tasks.md`, in dependency order, producing the actual code/behavior the spec
describes — while staying inside the boundaries `plan.md` and `constitution.md` already set.

## Input
{{ARGS}}

## Process
1. Confirm `specs/<NNN-feature-slug>/analysis-report.md` has no unresolved Blocking findings. If it
   does, or doesn't exist yet, stop and route back to `analyze`.
2. Work through `tasks.md` in dependency order. For each task:
   - Implement only what that task's definition of done requires — resist folding in unrelated
     cleanup or scope from later tasks.
   - Verify the task's done-check actually passes before marking it complete.
   - Check the box for that task in `tasks.md` (`- [x]`) so progress is visible and resumable.
3. If a task turns out to be impossible as written (the plan missed something), stop and report
   it rather than improvising a silent workaround — that's a `plan`/`tasks` gap, not an
   implementation detail to paper over.
4. When all tasks are checked off, do a final pass against `spec.md`'s scenarios to confirm each
   one is actually satisfied end-to-end, not just that its task is checked.

## Output
- Working code/behavior satisfying the tasks.
- `specs/<NNN-feature-slug>/tasks.md` updated with boxes checked as work completes.
- A short completion note appended to `specs/<NNN-feature-slug>/plan.md` (or a new `notes.md`) listing
  any deviations from the plan and why.

## Guardrail
Never mark a task done because it "should work" — the done-check defined in `tasks.md` must be
observed passing. If constitution or plan and the actual codebase disagree, stop and surface it
instead of quietly picking a side.
