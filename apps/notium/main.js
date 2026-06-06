const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

app.setName('Notium');

let mainWindow;
const recentFilesPath = () => path.join(app.getPath('userData'), 'recent-files.json');
const settingsPath = () => path.join(app.getPath('userData'), 'settings.json');
const sessionPath = () => path.join(app.getPath('userData'), 'session.json');

function getRecentFiles() {
  try {
    if (fs.existsSync(recentFilesPath())) {
      return JSON.parse(fs.readFileSync(recentFilesPath(), 'utf8'));
    }
  } catch (e) {}
  return [];
}

function addRecentFile(filePath) {
  let recent = getRecentFiles().filter(f => f !== filePath);
  recent.unshift(filePath);
  recent = recent.slice(0, 20);
  try {
    fs.writeFileSync(recentFilesPath(), JSON.stringify(recent));
    if (process.platform === 'darwin') app.addRecentDocument(filePath);
  } catch (e) {}
  buildMenu();
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 640,
    minHeight: 480,
    backgroundColor: '#1e1e1e',
    show: false,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    trafficLightPosition: { x: 12, y: 16 },
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });

  mainWindow.loadFile('renderer/index.html');

  mainWindow.once('ready-to-show', () => mainWindow.show());

  mainWindow.on('close', async (e) => {
    e.preventDefault();
    try {
      const safe = await mainWindow.webContents.executeJavaScript(
        'window._checkUnsaved ? window._checkUnsaved() : true'
      );
      if (safe) mainWindow.destroy();
    } catch (_) {
      mainWindow.destroy();
    }
  });
}

function buildMenu() {
  const recentItems = (() => {
    const files = getRecentFiles();
    if (!files.length) return [{ label: 'No Recent Files', enabled: false }];
    return [
      ...files.slice(0, 10).map(fp => ({
        label: path.basename(fp),
        sublabel: fp,
        click: () => openFileByPath(fp)
      })),
      { type: 'separator' },
      { label: 'Clear Recent Files', click: () => {
        try { fs.writeFileSync(recentFilesPath(), '[]'); } catch (e) {}
        buildMenu();
      }}
    ];
  })();

  const template = [
    {
      label: 'File',
      submenu: [
        { label: 'New File', accelerator: 'CmdOrCtrl+N', click: () => send('menu:new-file') },
        { label: 'New Window', accelerator: 'CmdOrCtrl+Shift+N', click: () => createWindow() },
        { type: 'separator' },
        { label: 'Open File…', accelerator: 'CmdOrCtrl+O', click: () => openFileDialog() },
        { label: 'Open Recent', submenu: recentItems },
        { type: 'separator' },
        { label: 'Save', accelerator: 'CmdOrCtrl+S', click: () => send('menu:save') },
        { label: 'Save As…', accelerator: 'CmdOrCtrl+Shift+S', click: () => send('menu:save-as') },
        { label: 'Save All', accelerator: 'CmdOrCtrl+Alt+S', click: () => send('menu:save-all') },
        { type: 'separator' },
        { label: 'Close Tab', accelerator: 'CmdOrCtrl+W', click: () => send('menu:close-tab') },
        { type: 'separator' },
        ...(process.platform !== 'darwin' ? [{ role: 'quit' }] : [])
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' },
        { type: 'separator' },
        { label: 'Find', accelerator: 'CmdOrCtrl+F', click: () => send('menu:find') },
        { label: 'Find & Replace', accelerator: 'CmdOrCtrl+H', click: () => send('menu:replace') },
        { label: 'Find Next', accelerator: 'CmdOrCtrl+G', click: () => send('menu:find-next') },
        { label: 'Find Previous', accelerator: 'CmdOrCtrl+Shift+G', click: () => send('menu:find-prev') },
        { type: 'separator' },
        { label: 'Toggle Line Comment', accelerator: 'CmdOrCtrl+/', click: () => send('menu:toggle-comment') },
        { label: 'Go to Line…', accelerator: 'CmdOrCtrl+L', click: () => send('menu:goto-line') },
        { label: 'Select Line', accelerator: 'CmdOrCtrl+I', click: () => send('menu:select-line') },
        { label: 'Duplicate Line', accelerator: 'CmdOrCtrl+D', click: () => send('menu:duplicate-line') }
      ]
    },
    {
      label: 'View',
      submenu: [
        { label: 'Command Palette', accelerator: 'CmdOrCtrl+Shift+P', click: () => send('menu:command-palette') },
        { type: 'separator' },
        { label: 'Zoom In', accelerator: 'CmdOrCtrl+Plus', click: () => send('menu:zoom-in') },
        { label: 'Zoom Out', accelerator: 'CmdOrCtrl+-', click: () => send('menu:zoom-out') },
        { label: 'Reset Zoom', accelerator: 'CmdOrCtrl+0', click: () => send('menu:zoom-reset') },
        { type: 'separator' },
        { label: 'Toggle Word Wrap', accelerator: 'Alt+Z', click: () => send('menu:toggle-wrap') },
        { label: 'Toggle Zen Mode', accelerator: 'CmdOrCtrl+Shift+Z', click: () => send('menu:zen-mode') },
        { type: 'separator' },
        { label: 'Settings', accelerator: 'CmdOrCtrl+,', click: () => send('menu:settings') },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        { role: 'toggleDevTools' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        { label: 'About Notium', click: () => send('menu:about') },
        { label: 'Open User Themes Folder', click: () => {
          const dir = path.join(app.getPath('userData'), 'themes');
          if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
          shell.openPath(dir);
        }},
        { label: 'Toggle DevTools', click: () => mainWindow.webContents.toggleDevTools() }
      ]
    }
  ];

  if (process.platform === 'darwin') {
    template.unshift({
      label: app.name,
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    });
  }

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function send(channel, data) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, data);
  }
}

async function openFileDialog() {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'All Files', extensions: ['*'] },
      { name: 'Text', extensions: ['txt', 'md', 'markdown', 'rst', 'log'] },
      { name: 'Web', extensions: ['html', 'htm', 'css', 'scss', 'less', 'json', 'xml', 'svg'] },
      { name: 'Script', extensions: ['js', 'ts', 'jsx', 'tsx', 'py', 'rb', 'go', 'rs', 'php', 'sh'] },
      { name: 'Data', extensions: ['json', 'yaml', 'yml', 'toml', 'csv', 'xml'] }
    ]
  });
  if (!result.canceled) {
    result.filePaths.forEach(fp => openFileByPath(fp));
  }
}

function openFileByPath(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    addRecentFile(filePath);
    send('file:opened', { filePath, content });
  } catch (e) {
    dialog.showErrorBox('Cannot Open File', e.message);
  }
}

// ─── Context Menu ────────────────────────────────────────────────────────────

ipcMain.on('context-menu:show', (event, items) => {
  const template = items.map(item => {
    if (item.type === 'separator') return { type: 'separator' };
    return {
      label: item.label,
      enabled: item.enabled !== false,
      accelerator: item.accelerator || undefined,
      click: () => {
        if (!event.sender.isDestroyed()) {
          event.sender.send('context-menu:clicked', item.id);
        }
      }
    };
  });
  Menu.buildFromTemplate(template).popup({ window: mainWindow });
});

// ─── IPC Handlers ────────────────────────────────────────────────────────────

ipcMain.handle('dialog:save-as', async (_, { defaultPath }) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath,
    filters: [{ name: 'All Files', extensions: ['*'] }]
  });
  if (result.canceled) return { canceled: true };
  try {
    return { success: true, filePath: result.filePath };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('file:save', async (_, { filePath, content }) => {
  try {
    fs.writeFileSync(filePath, content, 'utf8');
    addRecentFile(filePath);
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('file:read', async (_, filePath) => {
  try {
    return { success: true, content: fs.readFileSync(filePath, 'utf8') };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('recent:get', () => getRecentFiles());

ipcMain.handle('settings:get', () => {
  try {
    if (fs.existsSync(settingsPath())) {
      return JSON.parse(fs.readFileSync(settingsPath(), 'utf8'));
    }
  } catch (e) {}
  return null;
});

ipcMain.handle('settings:save', (_, settings) => {
  try {
    fs.writeFileSync(settingsPath(), JSON.stringify(settings, null, 2));
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('session:get', () => {
  try {
    if (fs.existsSync(sessionPath())) {
      return JSON.parse(fs.readFileSync(sessionPath(), 'utf8'));
    }
  } catch (e) {}
  return null;
});

ipcMain.handle('session:save', (_, session) => {
  try {
    fs.writeFileSync(sessionPath(), JSON.stringify(session));
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('theme:load-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [{ name: 'Notium Theme', extensions: ['json'] }]
  });
  if (result.canceled) return { canceled: true };
  try {
    const content = fs.readFileSync(result.filePaths[0], 'utf8');
    return { success: true, theme: JSON.parse(content), filePath: result.filePaths[0] };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('theme:save-file', async (_, { theme, name }) => {
  const themesDir = path.join(app.getPath('userData'), 'themes');
  if (!fs.existsSync(themesDir)) fs.mkdirSync(themesDir, { recursive: true });
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: path.join(themesDir, `${(name || 'my-theme').toLowerCase().replace(/\s+/g, '-')}.json`),
    filters: [{ name: 'Notium Theme', extensions: ['json'] }]
  });
  if (result.canceled) return { canceled: true };
  try {
    fs.writeFileSync(result.filePath, JSON.stringify(theme, null, 2));
    return { success: true, filePath: result.filePath };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

ipcMain.handle('theme:list-user', () => {
  const themesDir = path.join(app.getPath('userData'), 'themes');
  if (!fs.existsSync(themesDir)) return [];
  try {
    return fs.readdirSync(themesDir)
      .filter(f => f.endsWith('.json'))
      .map(f => {
        const fp = path.join(themesDir, f);
        try {
          const t = JSON.parse(fs.readFileSync(fp, 'utf8'));
          return { filePath: fp, name: t.name || f, author: t.author || 'Unknown' };
        } catch (e) {
          return null;
        }
      }).filter(Boolean);
  } catch (e) {
    return [];
  }
});

ipcMain.handle('dialog:confirm', async (_, { title, message, buttons }) => {
  const result = await dialog.showMessageBox(mainWindow, {
    type: 'question',
    buttons: buttons || ['Yes', 'No', 'Cancel'],
    defaultId: 0,
    cancelId: buttons ? buttons.length - 1 : 2,
    title: title || 'Notium',
    message
  });
  return result.response;
});

ipcMain.handle('dialog:error', async (_, { title, message }) => {
  await dialog.showErrorBox(title || 'Error', message);
});

ipcMain.on('shell:reveal', (_, filePath) => {
  shell.showItemInFolder(filePath);
});

ipcMain.handle('clipboard:write', (_, text) => {
  require('electron').clipboard.writeText(text);
});

ipcMain.on('app:set-title', (_, title) => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.setTitle(title);
});

ipcMain.on('app:close-confirmed', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.destroy();
});

// ─── App lifecycle ────────────────────────────────────────────────────────────

app.whenReady().then(() => {
  createWindow();
  buildMenu();
  const themesDir = path.join(app.getPath('userData'), 'themes');
  if (!fs.existsSync(themesDir)) fs.mkdirSync(themesDir, { recursive: true });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

app.on('open-file', (e, filePath) => {
  e.preventDefault();
  if (mainWindow) openFileByPath(filePath);
});
