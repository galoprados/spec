const { Menu, app, BrowserWindow } = require('electron');
const appConfig = require('./core/appConfig');

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'pt-BR', label: 'Português (BR)' },
];

function detectSystemLanguage() {
  const locale = (app.getLocale() || 'en').toLowerCase();
  return locale.startsWith('pt') ? 'pt-BR' : 'en';
}

function getCurrentLanguage() {
  return appConfig.getLanguage() || detectSystemLanguage();
}

function broadcastLanguage(lang) {
  BrowserWindow.getAllWindows().forEach((win) => {
    win.webContents.send('sdd:language-changed', lang);
  });
}

function setLanguage(lang) {
  appConfig.setLanguage(lang);
  broadcastLanguage(lang);
  Menu.setApplicationMenu(buildMenu());
}

function buildMenu() {
  const currentLang = getCurrentLanguage();

  const template = [
    {
      label: 'File',
      submenu: [{ role: 'quit' }],
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Language',
      submenu: LANGUAGES.map((lang) => ({
        label: lang.label,
        type: 'radio',
        checked: lang.code === currentLang,
        click: () => setLanguage(lang.code),
      })),
    },
  ];

  return Menu.buildFromTemplate(template);
}

module.exports = { buildMenu, getCurrentLanguage };
