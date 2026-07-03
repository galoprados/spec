# SDD Studio

Desktop tool (Electron) that scaffolds Spec-Driven Development (SDD) command files into a project,
adapted to the AI coding assistant(s) you actually use. It does not call any AI API itself — it
only generates the command/prompt files; you still run `/speckit.<phase>` inside your assistant.

## The 9-phase sequence

```
constitution → specify → clarify → plan → checklist → tasks → analyze → implement → converge
```

This is the official recommended order for production features — note that **checklist runs
after plan**, not right after clarify, because the technical plan surfaces spec gaps a checklist
written earlier would miss. The order forces a healthy separation between intention, requirement,
technical decision, and execution:

1. **constitution** — non-negotiable project principles.
2. **specify** — WHAT and WHY, no implementation detail.
3. **clarify** — resolve every ambiguity before planning.
4. **plan** — the technical HOW (architecture, data model, contracts).
5. **checklist** — pressure-test the spec for gaps, now with the plan's context.
6. **tasks** — small, ordered, dependency-aware execution units.
7. **analyze** — cross-check constitution/spec/plan/tasks for consistency.
8. **implement** — execute the tasks against the plan.
9. **converge** — check the implementation against spec/plan/tasks, append any missing work back
   to `tasks.md`, and loop `implement` → `converge` again until nothing is left to add.

Every per-feature artifact path uses the same `specs/<NNN-feature-slug>/...` numbering (e.g.
`specs/023-export-to-csv/spec.md`) consistently across all 9 phases.

## Running the app

```
npm start
```

## Usage

1. **Choose Folder…** — pick the project you want to scaffold commands into.
2. **AI Assistants** — check every assistant you have installed; the same canonical template gets
   re-emitted per assistant's native format.
3. **Templates** tab — the instructional text for each phase is editable per project
   ("regrar modelos"). Edits are stored under `<project>/.sdd/templates/<language>/<phase>.md` and
   override the built-in default for that language only; **Reset to default** removes the override.
4. **Generate Commands** — writes the command files for every selected assistant.
5. **Workflow** tab — shows each phase's status: whether commands were generated and whether an
   expected output artifact (e.g. `specs/*/spec.md`) was found on disk. This is best-effort and
   informative only — the app can't see what happens inside your AI assistant.

## Where files land per assistant

| Assistant | Output |
|---|---|
| Claude Code | `.claude/commands/speckit.<phase>.md` |
| GitHub Copilot | `.github/prompts/speckit.<phase>.prompt.md` |
| Cursor | `.cursor/commands/speckit.<phase>.md` |
| Gemini CLI | `.gemini/commands/speckit/<phase>.toml` (invoked as `/speckit:<phase>`) |
| Windsurf | `.windsurf/workflows/speckit.<phase>.md` |
| Codex CLI | Consolidated into `AGENTS.md` at the project root (Codex has no project-level custom command support; the app writes a clearly delimited managed block so any existing `AGENTS.md` content is preserved) |

## Project layout

```
src/main/            Electron main process (filesystem, IPC) — the only process that touches disk
  main.js              app lifecycle, window creation
  menu.js               native app menu, incl. the Language switcher
  ipc-handlers.js        wires renderer calls to the core modules below
  core/
    adapters/         one module per AI assistant + shared helpers
    appConfig.js       app-level settings (recent projects, last assistant selection, language)
    projectStore.js    per-project .sdd/state.json + per-language template overrides
    templates.js       merges localized defaults with project overrides for the current language
    generate.js        orchestrates adapters × phases → writes files
    workflow.js         best-effort artifact detection for the dashboard
  templates/
    manifest.js         the 9 phases, structural only (id, order)
    phaseText.js         localized title/summary per phase (en, pt-BR)
    defaults/<lang>/*.md default instructional body per phase, one folder per language
src/renderer/          plain HTML/CSS/vanilla JS UI (no framework/bundler)
```
