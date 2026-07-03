const { commandName, substituteArgs } = require('./shared');

module.exports = {
  id: 'windsurf',
  label: 'Windsurf',
  kind: 'per-phase',
  render(phase, body) {
    const placeholder = '(the text provided when running this workflow)';
    const header = `# ${phase.title}\n\n${phase.summary}\n\n`;
    const content = header + substituteArgs(body, placeholder) + '\n';
    return {
      relativeFilePath: `.windsurf/workflows/${commandName(phase.id)}.md`,
      fileContent: content,
    };
  },
};
