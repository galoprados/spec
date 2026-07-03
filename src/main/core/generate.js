const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { getAdapter } = require('./adapters');
const { listTemplates } = require('./templates');
const { mergeMarkedBlock, ensureDirAndWrite } = require('./adapters/shared');
const projectStore = require('./projectStore');

function hashBody(body) {
  return crypto.createHash('sha256').update(body).digest('hex').slice(0, 12);
}

function recordGeneration(state, assistantId, phaseId, phase) {
  state.generations[assistantId] = state.generations[assistantId] || {};
  state.generations[assistantId][phaseId] = {
    generatedAt: new Date().toISOString(),
    templateHash: hashBody(phase.body),
    lang: phase.lang,
  };
}

function generate(projectPath, assistantIds, lang) {
  const phases = listTemplates(projectPath, lang);
  const state = projectStore.readState(projectPath);
  const results = [];

  for (const assistantId of assistantIds) {
    const adapter = getAdapter(assistantId);
    const files = [];

    if (adapter.kind === 'consolidated') {
      const { relativeFilePath, fileContent: block } = adapter.renderAll(phases);
      const fullPath = path.join(projectPath, relativeFilePath);
      const existing = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, 'utf8') : '';
      const merged = mergeMarkedBlock(existing, adapter.id, block);
      fs.mkdirSync(path.dirname(fullPath), { recursive: true });
      fs.writeFileSync(fullPath, merged, 'utf8');
      files.push({ path: relativeFilePath, status: existing ? 'updated' : 'created' });
      phases.forEach((phase) => recordGeneration(state, assistantId, phase.id, phase));
    } else {
      for (const phase of phases) {
        const { relativeFilePath, fileContent } = adapter.render(phase, phase.body);
        const fullPath = path.join(projectPath, relativeFilePath);
        const existed = fs.existsSync(fullPath);
        ensureDirAndWrite(projectPath, relativeFilePath, fileContent);
        files.push({ path: relativeFilePath, status: existed ? 'updated' : 'created' });
        recordGeneration(state, assistantId, phase.id, phase);
      }
    }

    results.push({ assistantId, files });
  }

  state.selectedAssistants = assistantIds;
  projectStore.writeState(projectPath, state);

  return results;
}

module.exports = { generate };
