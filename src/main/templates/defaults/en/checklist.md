# Checklist

## Purpose
Produce a review checklist that pressure-tests the *spec itself* — not the code. Think of it as
unit tests for English: each item checks whether the spec is complete, unambiguous, and
consistent from one specific angle (e.g. UX, security, data-privacy, accessibility). Run this
after `plan`, not before — the technical plan often surfaces spec gaps and scope questions that
a checklist written straight after `clarify` would miss.

## Input
{{ARGS}}
(Use the input to pick which angle(s) this checklist should stress — default to a general
completeness pass if none is given.)

## Process
1. Load `specs/<NNN-feature-slug>/spec.md` and `specs/<NNN-feature-slug>/plan.md`. Refuse to
   generate a checklist against a spec that still has unresolved `[NEEDS CLARIFICATION]` markers
   — send it back to `clarify` first. Use the plan for technical context on what's actually being
   built, but keep every checklist item scoped to the spec's content, not the plan's.
2. For the chosen angle, write checklist items as falsifiable yes/no questions about the spec's
   content, not about the eventual implementation. Bad: "Is the API fast?" Good: "Does the spec
   state a maximum acceptable response time?"
3. Group items under the angle they test. Include at least: scenario completeness, edge cases,
   error/failure behavior, and any angle-specific items (e.g. for security: authz boundaries
   stated? for accessibility: keyboard/screen-reader behavior stated?).
4. Run the checklist against the spec yourself and mark each item Pass/Fail/Unclear. Failures and
   Unclears become new `[NEEDS CLARIFICATION]` markers fed back into `clarify`.

## Output
Write the result to `specs/<NNN-feature-slug>/checklists/<angle>.md`:

```markdown
# Checklist: <angle>

- [ ] <falsifiable question about the spec> — Pass/Fail/Unclear
```

## Guardrail
A checklist that only contains items the spec already answers well is not useful — bias toward
finding what's missing, not confirming what's present.
