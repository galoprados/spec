const { commandName, substituteArgs } = require('./shared');

module.exports = {
  id: 'cursor',
  label: 'Cursor',
  kind: 'per-phase',
  render(phase, body) {
    const placeholder = '(the text the user typed after this command)';
    const content = substituteArgs(body, placeholder) + '\n';
    return {
      relativeFilePath: `.cursor/commands/${commandName(phase.id)}.md`,
      fileContent: content,
    };
  },
};
