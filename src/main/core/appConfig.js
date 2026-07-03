const { app } = require('electron');
const fs = require('fs');
const path = require('path');

function configPath() {
  return path.join(app.getPath('userData'), 'config.json');
}

function defaultConfig() {
  return { recentProjects: [], lastAssistants: [], language: null };
}

function readConfig() {
  try {
    const raw = fs.readFileSync(configPath(), 'utf8');
    return { ...defaultConfig(), ...JSON.parse(raw) };
  } catch {
    return defaultConfig();
  }
}

function writeConfig(config) {
  fs.mkdirSync(path.dirname(configPath()), { recursive: true });
  fs.writeFileSync(configPath(), JSON.stringify(config, null, 2), 'utf8');
}

function addRecentProject(projectPath) {
  const config = readConfig();
  config.recentProjects = [projectPath, ...config.recentProjects.filter((p) => p !== projectPath)].slice(0, 10);
  writeConfig(config);
  return config.recentProjects;
}

function getRecentProjects() {
  return readConfig().recentProjects;
}

function getLastAssistants() {
  return readConfig().lastAssistants;
}

function setLastAssistants(ids) {
  const config = readConfig();
  config.lastAssistants = ids;
  writeConfig(config);
}

function getLanguage() {
  return readConfig().language;
}

function setLanguage(language) {
  const config = readConfig();
  config.language = language;
  writeConfig(config);
}

module.exports = {
  addRecentProject,
  getRecentProjects,
  getLastAssistants,
  setLastAssistants,
  getLanguage,
  setLanguage,
};
