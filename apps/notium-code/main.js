const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require('electron');
const path = require('path');
const fs   = require('fs');
const cp   = require('child_process');

app.setName('Notium Code');

let mainWindow;
const userDataFile = (name) => path.join(app.getPath('userData'), name);

// ── Persistence helpers ───────────────────────────────────────────────────────
function readJSON(file, fallback = null) {
  try { return JSON.parse(fs.readFileSync(userDataFile(file), 'utf8')); } catch { return fallback; }
}
function writeJSON(file, data) {
  try { fs.writeFileSync(userDataFile(file), JSON.stringify(data, null, 2)); } catch {}
}

function getRecentFiles() { return readJSON('recent-files.json', []); }
function addRecentFile(filePath) {
  let r = getRecentFiles().filter(f => f !== filePath);
  r.unshift(filePath);
  writeJSON('recent-files.json', r.slice(0, 20));
  if (process.platform === 'darwin') app.addRecentDocument(filePath);
  buildMenu();
}

// ── Window ────────────────────────────────────────────────────────────────────
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400, height: 900, minWidth: 800, minHeight: 560,
    backgroundColor: '#1e1e1e',
    show: false,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    trafficLightPosition: { x: 12, y: 16 },
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  mainWindow.loadFile('renderer/index.html');
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('close', async e => {
    e.preventDefault();
    try {
      const safe = await mainWindow.webContents.executeJavaScript(
        'window._checkUnsaved ? window._checkUnsaved() : true'
      );
      if (safe) mainWindow.destroy();
    } catch { mainWindow.destroy(); }
  });
}

// ── Menu ──────────────────────────────────────────────────────────────────────
function buildMenu() {
  const recent = getRecentFiles();
  const recentItems = recent.length
    ? [...recent.slice(0, 10).map(fp => ({
        label: path.basename(fp), sublabel: fp,
        click: () => openFileByPath(fp)
      })),
      { type: 'separator' },
      { label: 'Clear Recent', click: () => { writeJSON('recent-files.json', []); buildMenu(); } }
    ]
    : [{ label: 'No Recent Files', enabled: false }];

  const template = [
    {
      label: 'File', submenu: [
        { label: 'New File',        accelerator: 'CmdOrCtrl+N',       click: () => send('menu:new-file') },
        { label: 'New Window',      accelerator: 'CmdOrCtrl+Shift+N', click: () => createWindow() },
        { type: 'separator' },
        { label: 'Open File…',      accelerator: 'CmdOrCtrl+O',       click: () => openFileDialog() },
        { label: 'Open Folder…',    accelerator: 'CmdOrCtrl+Shift+O', click: () => openFolderDialog() },
        { label: 'Open Recent',     submenu: recentItems },
        { type: 'separator' },
        { label: 'Save',            accelerator: 'CmdOrCtrl+S',       click: () => send('menu:save') },
        { label: 'Save As…',        accelerator: 'CmdOrCtrl+Shift+S', click: () => send('menu:save-as') },
        { label: 'Save All',        accelerator: 'CmdOrCtrl+Alt+S',   click: () => send('menu:save-all') },
        { type: 'separator' },
        { label: 'Close Tab',       accelerator: 'CmdOrCtrl+W',       click: () => send('menu:close-tab') },
        ...(process.platform !== 'darwin' ? [{ type: 'separator' }, { role: 'quit' }] : [])
      ]
    },
    {
      label: 'Edit', submenu: [
        { role: 'undo' }, { role: 'redo' }, { type: 'separator' },
        { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' },
        { type: 'separator' },
        { label: 'Find',              accelerator: 'CmdOrCtrl+F',       click: () => send('menu:find') },
        { label: 'Find & Replace',    accelerator: 'CmdOrCtrl+H',       click: () => send('menu:replace') },
        { label: 'Find Next',         accelerator: 'CmdOrCtrl+G',       click: () => send('menu:find-next') },
        { label: 'Find Previous',     accelerator: 'CmdOrCtrl+Shift+G', click: () => send('menu:find-prev') },
        { type: 'separator' },
        { label: 'Toggle Comment',    accelerator: 'CmdOrCtrl+/',       click: () => send('menu:toggle-comment') },
        { label: 'Go to Line…',       accelerator: 'CmdOrCtrl+L',       click: () => send('menu:goto-line') },
        { label: 'Duplicate Line',    accelerator: 'CmdOrCtrl+D',       click: () => send('menu:duplicate-line') }
      ]
    },
    {
      label: 'View', submenu: [
        { label: 'Command Palette',  accelerator: 'CmdOrCtrl+Shift+P', click: () => send('menu:command-palette') },
        { type: 'separator' },
        { label: 'Toggle Sidebar',   accelerator: 'CmdOrCtrl+B',       click: () => send('menu:toggle-sidebar') },
        { label: 'Toggle Terminal',  accelerator: 'Ctrl+`',            click: () => send('menu:toggle-terminal') },
        { type: 'separator' },
        { label: 'Zoom In',          accelerator: 'CmdOrCtrl+Plus',    click: () => send('menu:zoom-in') },
        { label: 'Zoom Out',         accelerator: 'CmdOrCtrl+-',       click: () => send('menu:zoom-out') },
        { label: 'Reset Zoom',       accelerator: 'CmdOrCtrl+0',       click: () => send('menu:zoom-reset') },
        { type: 'separator' },
        { label: 'Toggle Word Wrap', accelerator: 'Alt+Z',             click: () => send('menu:toggle-wrap') },
        { label: 'Toggle Zen Mode',  accelerator: 'CmdOrCtrl+Shift+Z', click: () => send('menu:zen-mode') },
        { type: 'separator' },
        { label: 'Settings',         accelerator: 'CmdOrCtrl+,',       click: () => send('menu:settings') },
        { type: 'separator' },
        { role: 'togglefullscreen' }, { role: 'toggleDevTools' }
      ]
    },
    {
      label: 'Go', submenu: [
        { label: 'Go to Line…',       accelerator: 'CmdOrCtrl+L',       click: () => send('menu:goto-line') },
        { label: 'Go to Symbol…',     accelerator: 'CmdOrCtrl+Shift+O', click: () => send('menu:goto-symbol') },
        { type: 'separator' },
        { label: 'Switch Tab',        accelerator: 'CmdOrCtrl+Tab',     click: () => send('menu:next-tab') },
        { label: 'Previous Tab',      accelerator: 'CmdOrCtrl+Shift+Tab', click: () => send('menu:prev-tab') }
      ]
    },
    {
      label: 'Terminal', submenu: [
        { label: 'New Terminal',      accelerator: 'Ctrl+`',            click: () => send('menu:new-terminal') },
        { label: 'Clear Terminal',                                        click: () => send('menu:clear-terminal') },
        { label: 'Kill Terminal',                                         click: () => send('menu:kill-terminal') }
      ]
    },
    {
      label: 'Help', submenu: [
        { label: 'About Notium Code',                                    click: () => send('menu:about') },
        { label: 'Open User Themes Folder', click: () => {
            const d = path.join(app.getPath('userData'), 'themes');
            if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
            shell.openPath(d);
        }}
      ]
    }
  ];

  if (process.platform === 'darwin') {
    template.unshift({
      label: app.name, submenu: [
        { role: 'about' }, { type: 'separator' },
        { role: 'services' }, { type: 'separator' },
        { role: 'hide' }, { role: 'hideOthers' }, { role: 'unhide' },
        { type: 'separator' }, { role: 'quit' }
      ]
    });
  }
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function send(ch, data) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send(ch, data);
}

// ── File / Folder openers ─────────────────────────────────────────────────────
async function openFileDialog() {
  const r = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile', 'multiSelections'],
    filters: [{ name: 'All Files', extensions: ['*'] }]
  });
  if (!r.canceled) r.filePaths.forEach(openFileByPath);
}

async function openFolderDialog() {
  const r = await dialog.showOpenDialog(mainWindow, { properties: ['openDirectory'] });
  if (!r.canceled) send('folder:opened', r.filePaths[0]);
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

// ── IPC ───────────────────────────────────────────────────────────────────────
ipcMain.handle('dialog:save-as', async (_, { defaultPath }) => {
  const r = await dialog.showSaveDialog(mainWindow, { defaultPath, filters: [{ name: 'All Files', extensions: ['*'] }] });
  return r.canceled ? { canceled: true } : { success: true, filePath: r.filePath };
});
ipcMain.handle('file:save', async (_, { filePath, content }) => {
  try { fs.writeFileSync(filePath, content, 'utf8'); addRecentFile(filePath); return { success: true }; }
  catch (e) { return { success: false, error: e.message }; }
});
ipcMain.handle('file:read', async (_, p) => {
  try { return { success: true, content: fs.readFileSync(p, 'utf8') }; }
  catch (e) { return { success: false, error: e.message }; }
});
ipcMain.handle('folder:read', async (_, dirPath) => {
  try {
    return fs.readdirSync(dirPath, { withFileTypes: true })
      .map(e => ({ name: e.name, path: path.join(dirPath, e.name), isDir: e.isDirectory() }))
      .sort((a, b) => (a.isDir !== b.isDir ? (a.isDir ? -1 : 1) : a.name.localeCompare(b.name)));
  } catch { return []; }
});
ipcMain.handle('recent:get', () => getRecentFiles());
ipcMain.handle('settings:get', () => readJSON('settings.json'));
ipcMain.handle('settings:save', (_, s) => { writeJSON('settings.json', s); return { success: true }; });
ipcMain.handle('session:get', () => readJSON('nc-session.json'));
ipcMain.handle('session:save', (_, s) => { writeJSON('nc-session.json', s); return { success: true }; });
ipcMain.handle('theme:load-file', async () => {
  const r = await dialog.showOpenDialog(mainWindow, { properties: ['openFile'], filters: [{ name: 'Notium Theme', extensions: ['json'] }] });
  if (r.canceled) return { canceled: true };
  try { return { success: true, theme: JSON.parse(fs.readFileSync(r.filePaths[0], 'utf8')) }; }
  catch (e) { return { success: false, error: e.message }; }
});
ipcMain.handle('theme:list-user', () => {
  const d = path.join(app.getPath('userData'), 'themes');
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter(f => f.endsWith('.json')).map(f => {
    try { const t = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); return { filePath: path.join(d, f), name: t.name || f, author: t.author || '' }; }
    catch { return null; }
  }).filter(Boolean);
});
ipcMain.handle('dialog:confirm', async (_, { title, message, buttons }) => {
  const r = await dialog.showMessageBox(mainWindow, { type: 'question', buttons: buttons || ['Yes','No','Cancel'], defaultId: 0, cancelId: (buttons||['','','Cancel']).length - 1, title: title || 'Notium Code', message });
  return r.response;
});
ipcMain.handle('git:status', async (_, cwd) => {
  return new Promise(resolve => {
    cp.exec('git diff --unified=0 HEAD 2>/dev/null', { cwd, maxBuffer: 1024 * 512 }, (err, stdout) => resolve(stdout || ''));
  });
});
ipcMain.handle('git:branch', async (_, cwd) => {
  return new Promise(resolve => {
    cp.exec('git rev-parse --abbrev-ref HEAD 2>/dev/null', { cwd }, (err, stdout) => resolve((stdout || '').trim()));
  });
});
ipcMain.handle('clipboard:write', (_, text) => { require('electron').clipboard.writeText(text); });
ipcMain.on('shell:reveal', (_, p) => shell.showItemInFolder(p));
ipcMain.on('shell:open', (_, p) => shell.openPath(p));
ipcMain.on('app:set-title', (_, t) => { if (mainWindow && !mainWindow.isDestroyed()) mainWindow.setTitle(t); });
ipcMain.on('context-menu:show', (event, items) => {
  const tpl = items.map(item => item.type === 'separator' ? { type: 'separator' } : {
    label: item.label, enabled: item.enabled !== false,
    click: () => { if (!event.sender.isDestroyed()) event.sender.send('context-menu:clicked', item.id); }
  });
  Menu.buildFromTemplate(tpl).popup({ window: mainWindow });
});

// ── Terminal ──────────────────────────────────────────────────────────────────
let termProc = null;
ipcMain.on('terminal:spawn', (event, cwd) => {
  if (termProc) { try { termProc.kill(); } catch {} }
  const shell = process.platform === 'win32' ? 'cmd.exe' : (process.env.SHELL || '/bin/bash');
  termProc = cp.spawn(shell, [], { env: { ...process.env, TERM: 'xterm-color', COLORTERM: 'truecolor' }, cwd: cwd || process.env.HOME });
  termProc.stdout.on('data', d => { if (!event.sender.isDestroyed()) event.sender.send('terminal:data', d.toString()); });
  termProc.stderr.on('data', d => { if (!event.sender.isDestroyed()) event.sender.send('terminal:data', d.toString()); });
  termProc.on('close', () => { termProc = null; if (!event.sender.isDestroyed()) event.sender.send('terminal:closed'); });
});
ipcMain.on('terminal:input', (_, data) => { if (termProc && termProc.stdin.writable) termProc.stdin.write(data); });
ipcMain.on('terminal:kill', () => { if (termProc) { try { termProc.kill(); } catch {} termProc = null; } });
ipcMain.on('terminal:resize', () => {});

// ── App lifecycle ─────────────────────────────────────────────────────────────
app.whenReady().then(() => {
  createWindow();
  buildMenu();
  const d = path.join(app.getPath('userData'), 'themes');
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
app.on('open-file', (e, p) => { e.preventDefault(); if (mainWindow) openFileByPath(p); });
