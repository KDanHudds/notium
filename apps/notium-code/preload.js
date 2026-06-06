const { contextBridge, ipcRenderer } = require('electron');

const MENU_CHANNELS = [
  'menu:new-file','menu:save','menu:save-as','menu:save-all','menu:close-tab',
  'menu:find','menu:replace','menu:find-next','menu:find-prev',
  'menu:toggle-comment','menu:goto-line','menu:duplicate-line',
  'menu:zoom-in','menu:zoom-out','menu:zoom-reset',
  'menu:toggle-wrap','menu:zen-mode','menu:settings','menu:about',
  'menu:command-palette','menu:toggle-sidebar','menu:toggle-terminal',
  'menu:new-terminal','menu:clear-terminal','menu:kill-terminal',
  'menu:goto-symbol','menu:next-tab','menu:prev-tab',
  'file:opened','folder:opened'
];

contextBridge.exposeInMainWorld('api', {
  // Files
  saveFileAs:    (o)  => ipcRenderer.invoke('dialog:save-as', o),
  saveFile:      (o)  => ipcRenderer.invoke('file:save', o),
  readFile:      (p)  => ipcRenderer.invoke('file:read', p),
  readFolder:    (p)  => ipcRenderer.invoke('folder:read', p),

  // Recent / settings / session
  getRecentFiles: ()  => ipcRenderer.invoke('recent:get'),
  getSettings:    ()  => ipcRenderer.invoke('settings:get'),
  saveSettings:   (s) => ipcRenderer.invoke('settings:save', s),
  getSession:     ()  => ipcRenderer.invoke('session:get'),
  saveSession:    (s) => ipcRenderer.invoke('session:save', s),

  // Themes
  loadThemeFile:  ()  => ipcRenderer.invoke('theme:load-file'),
  listUserThemes: ()  => ipcRenderer.invoke('theme:list-user'),

  // Dialogs
  confirm:   (o) => ipcRenderer.invoke('dialog:confirm', o),

  // Git
  gitStatus: (cwd) => ipcRenderer.invoke('git:status', cwd),
  gitBranch: (cwd) => ipcRenderer.invoke('git:branch', cwd),

  // Shell / clipboard
  revealInFinder: (p)    => ipcRenderer.send('shell:reveal', p),
  openPath:       (p)    => ipcRenderer.send('shell:open', p),
  writeClipboard: (text) => ipcRenderer.invoke('clipboard:write', text),
  setTitle:       (t)    => ipcRenderer.send('app:set-title', t),

  // Context menus
  showContextMenu:   (items) => ipcRenderer.send('context-menu:show', items),
  onContextMenuClick: (cb)   => {
    const w = (_, id) => cb(id);
    ipcRenderer.on('context-menu:clicked', w);
    return () => ipcRenderer.removeListener('context-menu:clicked', w);
  },

  // Terminal
  termSpawn: (cwd)  => ipcRenderer.send('terminal:spawn', cwd),
  termInput: (data) => ipcRenderer.send('terminal:input', data),
  termKill:  ()     => ipcRenderer.send('terminal:kill'),
  onTermData:   (cb) => { const w = (_, d) => cb(d); ipcRenderer.on('terminal:data', w); return () => ipcRenderer.removeListener('terminal:data', w); },
  onTermClosed: (cb) => { const w = () => cb(); ipcRenderer.on('terminal:closed', w); return () => ipcRenderer.removeListener('terminal:closed', w); },

  // Menu events
  on: (channel, cb) => {
    if (!MENU_CHANNELS.includes(channel)) return;
    const w = (_, ...args) => cb(...args);
    ipcRenderer.on(channel, w);
    return () => ipcRenderer.removeListener(channel, w);
  }
});
