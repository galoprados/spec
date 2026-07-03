const fs = require('fs');
const path = require('path');

function sddDir(projectPath) {
  return path.join(projectPath, '.sdd');
}

function templatesDir(projectPath) {
  return path.join(sddDir(projectPath), 'templates');
}

function statePath(projectPath) {
  return path.join(sddDir(projectPath), 'state.json');
}

function defaultState() {
  // generations: { [assistantId]: { [phaseId]: { generatedAt, templateHash } } }
  return { selectedAssistants: [], generations: {} };
}

function readState(projectPath) {
  try {
    const raw = fs.readFileSync(statePath(projectPath), 'utf8');
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function writeState(projectPath, state) {
  fs.mkdirSync(sddDir(projectPath), { recursive: true });
  fs.writeFileSync(statePath(projectPath), JSON.stringify(state, null, 2), 'utf8');
}

// Overrides are scoped per language: a customization written while editing in Portuguese must
// never leak into an English generation (and vice versa).
function templateOverridePath(projectPath, lang, phaseId) {
  return path.join(templatesDir(projectPath), lang, `${phaseId}.md`);
}

function readTemplateOverride(projectPath, lang, phaseId) {
  try {
    return fs.readFileSync(templateOverridePath(projectPath, lang, phaseId), 'utf8');
  } catch {
    return null;
  }
}

function writeTemplateOverride(projectPath, lang, phaseId, body) {
  fs.mkdirSync(path.join(templatesDir(projectPath), lang), { recursive: true });
  fs.writeFileSync(templateOverridePath(projectPath, lang, phaseId), body, 'utf8');
}

function deleteTemplateOverride(projectPath, lang, phaseId) {
  const p = templateOverridePath(projectPath, lang, phaseId);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

module.exports = {
  readState,
  writeState,
  readTemplateOverride,
  writeTemplateOverride,
  deleteTemplateOverride,
};
