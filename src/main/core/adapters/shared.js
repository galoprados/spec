const fs = require('fs');
const path = require('path');

function commandName(phaseId) {
  return `speckit.${phaseId}`;
}

function ensureDirAndWrite(baseDir, relativeFilePath, content) {
  const fullPath = path.join(baseDir, relativeFilePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  return fullPath;
}

function formatYamlValue(value) {
  if (typeof value !== 'string') return String(value);
  if (/[:#\[\]{}"'|>]/.test(value)) return JSON.stringify(value);
  return value;
}

function buildYamlFrontmatter(fields) {
  const lines = ['---'];
  for (const [key, value] of Object.entries(fields)) {
    lines.push(`${key}: ${formatYamlValue(value)}`);
  }
  lines.push('---', '');
  return lines.join('\n');
}

function buildTomlCommand({ description, prompt }) {
  const safePrompt = prompt.replace(/'''/g, "' ' '");
  return `description = ${JSON.stringify(description)}\nprompt = '''\n${safePrompt}\n'''\n`;
}

function substituteArgs(body, placeholder) {
  return body.split('{{ARGS}}').join(placeholder);
}

function markStart(id) {
  return `<!-- sdd-studio:${id}:start -->`;
}

function markEnd(id) {
  return `<!-- sdd-studio:${id}:end -->`;
}

// Writes `block` into `existingContent` between markers scoped to `id`, replacing a prior
// managed block if present and leaving any other content in the file untouched. Used for
// consolidated fallback files (e.g. Codex's AGENTS.md) that may already contain user content.
function mergeMarkedBlock(existingContent, id, block) {
  const start = markStart(id);
  const end = markEnd(id);
  const wrapped = `${start}\n${block.trim()}\n${end}`;
  if (!existingContent) return wrapped + '\n';
  const startIdx = existingContent.indexOf(start);
  const endIdx = existingContent.indexOf(end);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    return existingContent.slice(0, startIdx) + wrapped + existingContent.slice(endIdx + end.length);
  }
  const separator = existingContent.endsWith('\n') ? '\n' : '\n\n';
  return existingContent + separator + wrapped + '\n';
}

module.exports = {
  commandName,
  ensureDirAndWrite,
  buildYamlFrontmatter,
  buildTomlCommand,
  substituteArgs,
  mergeMarkedBlock,
};
