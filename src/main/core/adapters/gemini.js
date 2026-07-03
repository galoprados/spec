const { buildTomlCommand, substituteArgs } = require('./shared');

module.exports = {
  id: 'gemini',
  label: 'Gemini CLI',
  kind: 'per-phase',
  render(phase, body) {
    const prompt = substituteArgs(body, '{{args}}');
    const content = buildTomlCommand({ description: phase.summary, prompt });
    return {
      relativeFilePath: `.gemini/commands/speckit/${phase.id}.toml`,
      fileContent: content,
    };
  },
};
