const { ipcMain, dialog, shell, BrowserWindow } = require('electron');
const path = require('path');

const appConfig = require('./core/appConfig');
const { listTemplates, saveTemplate, resetTemplate } = require('./core/templates');
const { listAdapters } = require('./core/adapters');
const { generate } = require('./core/generate');
const { getWorkflowStatus } = require('./core/workflow');
const { getCurrentLanguage } = require('./menu');

function registerIpcHandlers() {
  ipcMain.handle('sdd:selectProjectFolder', async () => {
    const win = BrowserWindow.getFocusedWindow();
    const result = await dialog.showOpenDialog(win, {
      properties: ['openDirectory', 'createDirectory'],
      title: 'Select the project folder to generate SDD documents into',
    });
    if (result.canceled || result.filePaths.length === 0) return null;
    const projectPath = result.filePaths[0];
    appConfig.addRecentProject(projectPath);
    return projectPath;
  });

  ipcMain.handle('sdd:getRecentProjects', () => appConfig.getRecentProjects());

  ipcMain.handle('sdd:listAdapters', () => listAdapters());

  ipcMain.handle('sdd:getLastAssistants', () => appConfig.getLastAssistants());

  ipcMain.handle('sdd:setLastAssistants', (_event, ids) => {
    appConfig.setLastAssistants(ids);
  });

  ipcMain.handle('sdd:getLanguage', () => getCurrentLanguage());

  // Template content and generated command language always follow the app's current language
  // (set via the native menu) — the renderer never needs to pass it explicitly.
  ipcMain.handle('sdd:listTemplates', (_event, projectPath) => listTemplates(projectPath, getCurrentLanguage()));

  ipcMain.handle('sdd:saveTemplate', (_event, projectPath, phaseId, body) =>
    saveTemplate(projectPath, getCurrentLanguage(), phaseId, body)
  );

  ipcMain.handle('sdd:resetTemplate', (_event, projectPath, phaseId) =>
    resetTemplate(projectPath, getCurrentLanguage(), phaseId)
  );

  ipcMain.handle('sdd:generate', (_event, projectPath, assistantIds) => {
    const results = generate(projectPath, assistantIds, getCurrentLanguage());
    appConfig.setLastAssistants(assistantIds);
    appConfig.addRecentProject(projectPath);
    return results;
  });

  ipcMain.handle('sdd:getWorkflowStatus', (_event, projectPath) => getWorkflowStatus(projectPath));

  ipcMain.handle('sdd:openInFolder', (_event, projectPath, relativePath) => {
    const target = relativePath ? path.join(projectPath, relativePath) : projectPath;
    shell.showItemInFolder(target);
  });
}

module.exports = { registerIpcHandlers };
