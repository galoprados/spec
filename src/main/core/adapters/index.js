const claude = require('./claude');
const copilot = require('./copilot');
const cursor = require('./cursor');
const gemini = require('./gemini');
const windsurf = require('./windsurf');
const codex = require('./codex');

const registry = { claude, copilot, cursor, gemini, windsurf, codex };

function listAdapters() {
  return Object.values(registry).map(({ id, label, kind }) => ({ id, label, kind }));
}

function getAdapter(id) {
  const adapter = registry[id];
  if (!adapter) throw new Error(`Unknown assistant adapter: ${id}`);
  return adapter;
}

module.exports = { registry, listAdapters, getAdapter };
