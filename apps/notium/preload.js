const { contextBridge, ipcRenderer } = require('electron');

const VALID_CHANNELS = [
  'menu:new-file', 'menu:save', 'menu:save-as', 'menu:save-all', 'menu:close-tab',
  'menu:find', 'menu:replace', 'menu:find-next', 'menu:find-prev',
  'menu:toggle-comment', 'menu:goto-line', 'menu:select-line', 'menu:duplicate-line',
  'menu:zoom-in', 'menu:zoom-out', 'menu:zoom-reset',
  'menu:toggle-wrap', 'menu:zen-mode', 'menu:settings', 'menu:about',
  'menu:command-palette', 'file:opened'
];

contextBridge.exposeInMainWorld('api', {
  // File system
  saveFileAs: (opts) => ipcRenderer.invoke('dialog:save-as', opts),
  saveFile: (opts) => ipcRenderer.invoke('file:save', opts),
  readFile: (filePath) => ipcRenderer.invoke('file:read', filePath),

  // Recent files
  getRecentFiles: () => ipcRenderer.invoke('recent:get'),

  // Settings
  getSettings: () => ipcRenderer.invoke('settings:get'),
  saveSettings: (s) => ipcRenderer.invoke('settings:save', s),

  // Session
  getSession: () => ipcRenderer.invoke('session:get'),
  saveSession: (s) => ipcRenderer.invoke('session:save', s),

  // Themes
  loadThemeFile: () => ipcRenderer.invoke('theme:load-file'),
  saveThemeFile: (opts) => ipcRenderer.invoke('theme:save-file', opts),
  listUserThemes: () => ipcRenderer.invoke('theme:list-user'),

  // Dialogs
  confirm: (opts) => ipcRenderer.invoke('dialog:confirm', opts),
  showError: (opts) => ipcRenderer.invoke('dialog:error', opts),

  // Window
  setTitle: (t) => ipcRenderer.send('app:set-title', t),
  closeConfirmed: () => ipcRenderer.send('app:close-confirmed'),

  // Menu event subscription
  on: (channel, cb) => {
    if (!VALID_CHANNELS.includes(channel)) return;
    const wrapped = (_, ...args) => cb(...args);
    ipcRenderer.on(channel, wrapped);
    return () => ipcRenderer.removeListener(channel, wrapped);
  },

  // Shell / clipboard
  revealInFinder: (filePath) => ipcRenderer.send('shell:reveal', filePath),
  writeClipboard: (text) => ipcRenderer.invoke('clipboard:write', text),

  // Native context menus
  showContextMenu: (items) => ipcRenderer.send('context-menu:show', items),
  onContextMenuClick: (cb) => {
    const wrapped = (_, id) => cb(id);
    ipcRenderer.on('context-menu:clicked', wrapped);
    return () => ipcRenderer.removeListener('context-menu:clicked', wrapped);
  }
});
