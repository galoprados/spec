const { commandName, buildYamlFrontmatter, substituteArgs } = require('./shared');

module.exports = {
  id: 'copilot',
  label: 'GitHub Copilot',
  kind: 'per-phase',
  render(phase, body) {
    const frontmatter = buildYamlFrontmatter({
      description: phase.summary,
      agent: 'agent',
    });
    const content = frontmatter + substituteArgs(body, '${input:args}') + '\n';
    return {
      relativeFilePath: `.github/prompts/${commandName(phase.id)}.prompt.md`,
      fileContent: content,
    };
  },
};
