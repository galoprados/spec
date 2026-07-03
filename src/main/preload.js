const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sdd', {
  selectProjectFolder: () => ipcRenderer.invoke('sdd:selectProjectFolder'),
  getRecentProjects: () => ipcRenderer.invoke('sdd:getRecentProjects'),
  listAdapters: () => ipcRenderer.invoke('sdd:listAdapters'),
  getLastAssistants: () => ipcRenderer.invoke('sdd:getLastAssistants'),
  setLastAssistants: (ids) => ipcRenderer.invoke('sdd:setLastAssistants', ids),
  getLanguage: () => ipcRenderer.invoke('sdd:getLanguage'),
  onLanguageChanged: (callback) => {
    const listener = (_event, lang) => callback(lang);
    ipcRenderer.on('sdd:language-changed', listener);
    return () => ipcRenderer.removeListener('sdd:language-changed', listener);
  },
  listTemplates: (projectPath) => ipcRenderer.invoke('sdd:listTemplates', projectPath),
  saveTemplate: (projectPath, phaseId, body) =>
    ipcRenderer.invoke('sdd:saveTemplate', projectPath, phaseId, body),
  resetTemplate: (projectPath, phaseId) => ipcRenderer.invoke('sdd:resetTemplate', projectPath, phaseId),
  generate: (projectPath, assistantIds) => ipcRenderer.invoke('sdd:generate', projectPath, assistantIds),
  getWorkflowStatus: (projectPath) => ipcRenderer.invoke('sdd:getWorkflowStatus', projectPath),
  openInFolder: (projectPath, relativePath) =>
    ipcRenderer.invoke('sdd:openInFolder', projectPath, relativePath),
});
