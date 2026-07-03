# Constitution

## Purpose
Establish the non-negotiable principles that every later phase (specify, clarify, plan, checklist,
tasks, analyze, implement, converge) must obey. The constitution is written once per project and
amended rarely and deliberately — it is the highest-authority document in this workflow.

## Input
{{ARGS}}

## Process
1. If a constitution already exists at the output path below, treat this as an amendment: show a
   diff of what changes and why, and bump the version note at the bottom of the file.
2. Otherwise, draft principles from the input above. Cover, at minimum:
   - **Product principles** — what this project optimizes for and what it explicitly refuses to
     trade away (e.g. "correctness over speed of delivery", "no telemetry without consent").
   - **Engineering principles** — testing bar, dependency policy, backward-compatibility stance,
     code review expectations.
   - **Process principles** — how the specify → clarify → plan → checklist → tasks → analyze →
     implement → converge sequence is enforced on this project, and what "done" means for a phase.
3. Keep each principle to one short paragraph: a rule, then the reason it exists. Avoid vague
   aspirational language ("be excellent") — every principle must be checkable by a reviewer.
4. Do not include feature-specific decisions here. If input contains scoped feature detail, route
   it to `specify` instead and keep the constitution feature-agnostic.

## Output
Write the result to `.specify/memory/constitution.md` using this skeleton:

```markdown
# Project Constitution

## Product Principles
- ...

## Engineering Principles
- ...

## Process Principles
- ...

## Amendment Log
- vN — YYYY-MM-DD — summary of change
```

## Guardrail
Every later phase must be checked against this file before its output is accepted. If a later
phase's output conflicts with a principle here, the conflict is resolved by amending the
constitution explicitly (with a logged reason) — never by silently ignoring it.
