# Analyze

## Purpose
Cross-check `constitution.md`, `spec.md`, `plan.md`, and `tasks.md` against each other for
consistency and coverage gaps before any code is written. This is the last checkpoint before
`implement` — catching a conflict here is far cheaper than catching it mid-implementation.

## Input
{{ARGS}}

## Process
1. Load all four artifacts for the feature: constitution, spec, plan, tasks.
2. Check, and report a finding for each violation found:
   - **Coverage** — does every scenario in `spec.md` map to at least one task in `tasks.md`? Does
     every task trace back to a scenario or plan decision (no orphan tasks)?
   - **Consistency** — does `plan.md` contradict anything in `spec.md` (e.g. plans for behavior
     the spec doesn't describe, or ignores a scenario the spec requires)?
   - **Constitution compliance** — does any decision in `plan.md` or `tasks.md` violate a stated
     principle in `constitution.md`?
   - **Ambiguity leakage** — did any `[NEEDS CLARIFICATION]` marker survive into `plan.md` or
     `tasks.md` unresolved?
3. Classify each finding as Blocking (must fix before `implement`) or Advisory (worth noting, safe
   to proceed). Do not silently fix findings yourself — report them for the relevant phase to
   address, so the audit trail stays honest.

## Output
Write the result to `specs/<NNN-feature-slug>/analysis-report.md`:

```markdown
# Analysis Report: <feature name>

## Blocking Findings
- [source: spec.md|plan.md|tasks.md] <finding>

## Advisory Findings
- [source: ...] <finding>

## Coverage Summary
Scenarios covered: X/Y — Tasks traced: X/Y
```

## Guardrail
If there are any Blocking findings, `implement` must not start until they're resolved and this
report is re-run clean.
