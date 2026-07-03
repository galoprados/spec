const { commandName, buildYamlFrontmatter, substituteArgs } = require('./shared');

module.exports = {
  id: 'claude',
  label: 'Claude Code',
  kind: 'per-phase',
  render(phase, body) {
    const frontmatter = buildYamlFrontmatter({
      description: phase.summary,
      'argument-hint': '[feature description or context]',
    });
    const content = frontmatter + substituteArgs(body, '$ARGUMENTS') + '\n';
    return {
      relativeFilePath: `.claude/commands/${commandName(phase.id)}.md`,
      fileContent: content,
    };
  },
};
