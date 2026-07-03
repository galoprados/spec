const fs = require('fs');
const path = require('path');
const manifest = require('../templates/manifest');
const phaseText = require('../templates/phaseText');
const projectStore = require('./projectStore');

const DEFAULTS_DIR = path.join(__dirname, '..', 'templates', 'defaults');
const FALLBACK_LANG = 'en';

function normalizeLang(lang) {
  return phaseText[lang] ? lang : FALLBACK_LANG;
}

function readDefaultBody(lang, phaseId) {
  const primary = path.join(DEFAULTS_DIR, lang, `${phaseId}.md`);
  if (fs.existsSync(primary)) return fs.readFileSync(primary, 'utf8');
  return fs.readFileSync(path.join(DEFAULTS_DIR, FALLBACK_LANG, `${phaseId}.md`), 'utf8');
}

function listTemplates(projectPath, lang) {
  const resolvedLang = normalizeLang(lang);
  const text = phaseText[resolvedLang];
  return manifest
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((phase) => {
      const override = projectPath ? projectStore.readTemplateOverride(projectPath, resolvedLang, phase.id) : null;
      const display = text[phase.id];
      return {
        id: phase.id,
        order: phase.order,
        title: display.title,
        summary: display.summary,
        lang: resolvedLang,
        body: override !== null ? override : readDefaultBody(resolvedLang, phase.id),
        isOverridden: override !== null,
      };
    });
}

function getTemplate(projectPath, lang, phaseId) {
  const found = listTemplates(projectPath, lang).find((t) => t.id === phaseId);
  if (!found) throw new Error(`Unknown phase: ${phaseId}`);
  return found;
}

function saveTemplate(projectPath, lang, phaseId, body) {
  projectStore.writeTemplateOverride(projectPath, normalizeLang(lang), phaseId, body);
  return getTemplate(projectPath, lang, phaseId);
}

function resetTemplate(projectPath, lang, phaseId) {
  projectStore.deleteTemplateOverride(projectPath, normalizeLang(lang), phaseId);
  return getTemplate(projectPath, lang, phaseId);
}

module.exports = { listTemplates, getTemplate, saveTemplate, resetTemplate };
