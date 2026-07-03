const fs = require('fs');
const path = require('path');
const manifest = require('../templates/manifest');
const projectStore = require('./projectStore');

function listFeatureDirs(projectPath) {
  const specsDir = path.join(projectPath, 'specs');
  if (!fs.existsSync(specsDir)) return [];
  return fs
    .readdirSync(specsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(specsDir, entry.name));
}

function anyFeatureHasFile(projectPath, relativeFile) {
  return listFeatureDirs(projectPath).some((dir) => fs.existsSync(path.join(dir, relativeFile)));
}

function anyFeatureHasNonEmptyDir(projectPath, relativeDir) {
  return listFeatureDirs(projectPath).some((dir) => {
    const full = path.join(dir, relativeDir);
    return fs.existsSync(full) && fs.readdirSync(full).length > 0;
  });
}

// The clarify template's own "## Clarifications" heading is localized per language (e.g.
// "## Esclarecimentos" in pt-BR), so this checks every known variant rather than assuming English.
const CLARIFICATIONS_HEADINGS = ['## Clarifications', '## Esclarecimentos'];

function anyFeatureSpecHasClarifications(projectPath) {
  return listFeatureDirs(projectPath).some((dir) => {
    const specPath = path.join(dir, 'spec.md');
    if (!fs.existsSync(specPath)) return false;
    const content = fs.readFileSync(specPath, 'utf8');
    return CLARIFICATIONS_HEADINGS.some((heading) => content.includes(heading));
  });
}

function anyFeatureHasCheckedTask(projectPath) {
  return listFeatureDirs(projectPath).some((dir) => {
    const tasksPath = path.join(dir, 'tasks.md');
    if (!fs.existsSync(tasksPath)) return false;
    return /- \[x\]/i.test(fs.readFileSync(tasksPath, 'utf8'));
  });
}

const ARTIFACT_DETECTORS = {
  constitution: (projectPath) => fs.existsSync(path.join(projectPath, '.specify/memory/constitution.md')),
  specify: (projectPath) => anyFeatureHasFile(projectPath, 'spec.md'),
  clarify: anyFeatureSpecHasClarifications,
  checklist: (projectPath) => anyFeatureHasNonEmptyDir(projectPath, 'checklists'),
  plan: (projectPath) => anyFeatureHasFile(projectPath, 'plan.md'),
  tasks: (projectPath) => anyFeatureHasFile(projectPath, 'tasks.md'),
  analyze: (projectPath) => anyFeatureHasFile(projectPath, 'analysis-report.md'),
  implement: anyFeatureHasCheckedTask,
  // converge only ever amends the existing tasks.md — there's no separate artifact or marker to
  // distinguish "converge ran" from "implement ran", so this is left undetectable on purpose
  // rather than guessing.
  converge: () => false,
};

function getWorkflowStatus(projectPath) {
  const state = projectStore.readState(projectPath);
  const generatedPhases = new Set();
  for (const assistantId of Object.keys(state.generations || {})) {
    for (const phaseId of Object.keys(state.generations[assistantId] || {})) {
      generatedPhases.add(phaseId);
    }
  }

  return manifest
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((phase) => ({
      phaseId: phase.id,
      order: phase.order,
      commandsGenerated: generatedPhases.has(phase.id),
      artifactDetected: ARTIFACT_DETECTORS[phase.id](projectPath),
    }));
}

module.exports = { getWorkflowStatus };
