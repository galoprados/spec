const { substituteArgs } = require('./shared');

const NOTE = [
  '## SDD workflow',
  '',
  'Codex CLI does not support project-checked-in custom slash commands (only user-home',
  '`~/.codex/prompts/`, which is not shareable via this repo). Instead, follow the phases below',
  'in order as ambient repo instructions whenever asked to work on this project via the',
  'Spec-Driven Development (SDD) workflow: constitution -> specify -> clarify -> checklist ->',
  'plan -> tasks -> analyze -> implement.',
  '',
].join('\n');

module.exports = {
  id: 'codex',
  label: 'Codex CLI',
  kind: 'consolidated',
  renderAll(phases) {
    const placeholder = '(the feature description or context provided by the user)';
    const sections = phases
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((phase) => {
        const body = substituteArgs(phase.body, placeholder);
        return `## ${phase.order}. ${phase.title} — \`/speckit.${phase.id}\`\n\n${phase.summary}\n\n${body}`;
      })
      .join('\n\n---\n\n');
    return {
      relativeFilePath: 'AGENTS.md',
      fileContent: NOTE + '\n' + sections + '\n',
    };
  },
};
