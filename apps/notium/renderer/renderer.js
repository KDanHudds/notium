'use strict';

// ── Built-in Themes ────────────────────────────────────────────────────────────
const THEMES = {
  'dark-plus': {
    name: 'Dark+', author: 'Notium', type: 'dark',
    editor: { bg:'#1e1e1e', fg:'#d4d4d4', cursor:'#d4d4d4', sel:'#264f78', lineHL:'#2a2d2e',
      gutter:'#1e1e1e', gutterFg:'#858585', keyword:'#569cd6', op:'#d4d4d4', variable:'#9cdcfe',
      variable2:'#9cdcfe', fn:'#dcdcaa', string:'#ce9178', string2:'#ce9178', number:'#b5cea8',
      comment:'#6a9955', meta:'#569cd6', tag:'#569cd6', attr:'#9cdcfe', builtin:'#4ec9b0',
      prop:'#9cdcfe', type:'#4ec9b0', bracket:'#d4d4d4', error:'#f44747', def:'#dcdcaa' },
    ui: { bg:'#1e1e1e', bg2:'#252526', bg3:'#2d2d2d', bg4:'#333333', tabBar:'#2d2d2d',
      tabActive:'#1e1e1e', tabHover:'#2a2d2e', tabText:'#969696', tabActiveText:'#ffffff',
      border:'#474747', statusBg:'#007acc', statusText:'#ffffff', findBg:'#252526',
      accent:'#007acc', btn:'#0e639c', btnHover:'#1177bb', btnText:'#ffffff',
      inputBg:'#3c3c3c', inputText:'#d4d4d4', inputBorder:'#5a5a5a', scroll:'#424242',
      text:'#d4d4d4', textMuted:'#969696', experimental:'#b5890a' }
  },
  'light-plus': {
    name: 'Light+', author: 'Notium', type: 'light',
    editor: { bg:'#ffffff', fg:'#000000', cursor:'#000000', sel:'#add6ff', lineHL:'#f0f0f0',
      gutter:'#f8f8f8', gutterFg:'#999999', keyword:'#0000ff', op:'#000000', variable:'#001080',
      variable2:'#001080', fn:'#795e26', string:'#a31515', string2:'#a31515', number:'#098658',
      comment:'#008000', meta:'#0000ff', tag:'#800000', attr:'#e50000', builtin:'#267f99',
      prop:'#001080', type:'#267f99', bracket:'#000000', error:'#e44', def:'#795e26' },
    ui: { bg:'#ffffff', bg2:'#f3f3f3', bg3:'#ececec', bg4:'#e1e1e1', tabBar:'#f3f3f3',
      tabActive:'#ffffff', tabHover:'#ebebeb', tabText:'#666666', tabActiveText:'#333333',
      border:'#ddd', statusBg:'#007acc', statusText:'#ffffff', findBg:'#f3f3f3',
      accent:'#007acc', btn:'#0e639c', btnHover:'#1177bb', btnText:'#ffffff',
      inputBg:'#ffffff', inputText:'#333333', inputBorder:'#ccc', scroll:'#c1c1c1',
      text:'#333333', textMuted:'#777777', experimental:'#b5890a' }
  },
  'monokai': {
    name: 'Monokai', author: 'Notium', type: 'dark',
    editor: { bg:'#272822', fg:'#f8f8f2', cursor:'#f8f8f0', sel:'#49483e', lineHL:'#3e3d32',
      gutter:'#272822', gutterFg:'#75715e', keyword:'#f92672', op:'#f92672', variable:'#f8f8f2',
      variable2:'#fd971f', fn:'#a6e22e', string:'#e6db74', string2:'#e6db74', number:'#ae81ff',
      comment:'#75715e', meta:'#f92672', tag:'#f92672', attr:'#a6e22e', builtin:'#66d9ef',
      prop:'#a6e22e', type:'#66d9ef', bracket:'#f8f8f2', error:'#f92672', def:'#a6e22e' },
    ui: { bg:'#272822', bg2:'#1e1f1c', bg3:'#31322c', bg4:'#3e3d32', tabBar:'#1e1f1c',
      tabActive:'#272822', tabHover:'#31322c', tabText:'#75715e', tabActiveText:'#f8f8f2',
      border:'#3e3d32', statusBg:'#75715e', statusText:'#f8f8f2', findBg:'#1e1f1c',
      accent:'#a6e22e', btn:'#a6e22e', btnHover:'#b8f038', btnText:'#272822',
      inputBg:'#31322c', inputText:'#f8f8f2', inputBorder:'#49483e', scroll:'#49483e',
      text:'#f8f8f2', textMuted:'#75715e', experimental:'#fd971f' }
  },
  'dracula': {
    name: 'Dracula', author: 'Notium', type: 'dark',
    editor: { bg:'#282a36', fg:'#f8f8f2', cursor:'#f8f8f2', sel:'#44475a', lineHL:'#44475a',
      gutter:'#282a36', gutterFg:'#6272a4', keyword:'#ff79c6', op:'#ff79c6', variable:'#f8f8f2',
      variable2:'#8be9fd', fn:'#50fa7b', string:'#f1fa8c', string2:'#f1fa8c', number:'#bd93f9',
      comment:'#6272a4', meta:'#ff79c6', tag:'#ff79c6', attr:'#50fa7b', builtin:'#8be9fd',
      prop:'#66d9ef', type:'#8be9fd', bracket:'#f8f8f2', error:'#ff5555', def:'#50fa7b' },
    ui: { bg:'#282a36', bg2:'#21222c', bg3:'#343746', bg4:'#44475a', tabBar:'#21222c',
      tabActive:'#282a36', tabHover:'#343746', tabText:'#6272a4', tabActiveText:'#f8f8f2',
      border:'#44475a', statusBg:'#6272a4', statusText:'#f8f8f2', findBg:'#21222c',
      accent:'#bd93f9', btn:'#6272a4', btnHover:'#7283b5', btnText:'#f8f8f2',
      inputBg:'#343746', inputText:'#f8f8f2', inputBorder:'#44475a', scroll:'#44475a',
      text:'#f8f8f2', textMuted:'#6272a4', experimental:'#ffb86c' }
  },
  'nord': {
    name: 'Nord', author: 'Notium', type: 'dark',
    editor: { bg:'#2e3440', fg:'#d8dee9', cursor:'#d8dee9', sel:'#434c5e', lineHL:'#3b4252',
      gutter:'#2e3440', gutterFg:'#4c566a', keyword:'#81a1c1', op:'#81a1c1', variable:'#d8dee9',
      variable2:'#88c0d0', fn:'#88c0d0', string:'#a3be8c', string2:'#a3be8c', number:'#b48ead',
      comment:'#4c566a', meta:'#81a1c1', tag:'#81a1c1', attr:'#8fbcbb', builtin:'#8fbcbb',
      prop:'#88c0d0', type:'#8fbcbb', bracket:'#eceff4', error:'#bf616a', def:'#88c0d0' },
    ui: { bg:'#2e3440', bg2:'#272c36', bg3:'#3b4252', bg4:'#434c5e', tabBar:'#272c36',
      tabActive:'#2e3440', tabHover:'#3b4252', tabText:'#616e88', tabActiveText:'#eceff4',
      border:'#434c5e', statusBg:'#4c566a', statusText:'#eceff4', findBg:'#272c36',
      accent:'#88c0d0', btn:'#4c566a', btnHover:'#5e6779', btnText:'#eceff4',
      inputBg:'#3b4252', inputText:'#d8dee9', inputBorder:'#434c5e', scroll:'#434c5e',
      text:'#d8dee9', textMuted:'#616e88', experimental:'#ebcb8b' }
  },
  'solarized-dark': {
    name: 'Solarized Dark', author: 'Notium', type: 'dark',
    editor: { bg:'#002b36', fg:'#839496', cursor:'#839496', sel:'#073642', lineHL:'#073642',
      gutter:'#002b36', gutterFg:'#586e75', keyword:'#859900', op:'#657b83', variable:'#839496',
      variable2:'#268bd2', fn:'#268bd2', string:'#2aa198', string2:'#2aa198', number:'#d33682',
      comment:'#586e75', meta:'#859900', tag:'#268bd2', attr:'#93a1a1', builtin:'#b58900',
      prop:'#268bd2', type:'#b58900', bracket:'#93a1a1', error:'#dc322f', def:'#268bd2' },
    ui: { bg:'#002b36', bg2:'#073642', bg3:'#0e4454', bg4:'#073642', tabBar:'#001f27',
      tabActive:'#002b36', tabHover:'#073642', tabText:'#586e75', tabActiveText:'#93a1a1',
      border:'#073642', statusBg:'#073642', statusText:'#93a1a1', findBg:'#073642',
      accent:'#268bd2', btn:'#268bd2', btnHover:'#4da3e8', btnText:'#fdf6e3',
      inputBg:'#073642', inputText:'#839496', inputBorder:'#0e4454', scroll:'#073642',
      text:'#839496', textMuted:'#586e75', experimental:'#b58900' }
  }
};

// ── Language map ──────────────────────────────────────────────────────────────
const LANG_MAP = {
  js: {mode:'javascript', label:'JavaScript'}, jsx: {mode:'jsx', label:'JSX'},
  ts: {mode:{name:'javascript',typescript:true}, label:'TypeScript'},
  tsx: {mode:{name:'javascript',typescript:true}, label:'TSX'},
  py: {mode:'python', label:'Python'}, pyw: {mode:'python', label:'Python'},
  html: {mode:'htmlmixed', label:'HTML'}, htm: {mode:'htmlmixed', label:'HTML'},
  css: {mode:'css', label:'CSS'}, scss: {mode:'css', label:'SCSS'},
  less: {mode:'css', label:'Less'},
  json: {mode:{name:'javascript',json:true}, label:'JSON'},
  md: {mode:'markdown', label:'Markdown'}, markdown: {mode:'markdown', label:'Markdown'},
  xml: {mode:'xml', label:'XML'}, svg: {mode:'xml', label:'SVG'},
  sh: {mode:'shell', label:'Shell'}, bash: {mode:'shell', label:'Bash'},
  zsh: {mode:'shell', label:'Shell'},
  sql: {mode:'sql', label:'SQL'},
  rb: {mode:'ruby', label:'Ruby'},
  go: {mode:'go', label:'Go'},
  rs: {mode:'rust', label:'Rust'},
  c: {mode:'clike', label:'C'}, h: {mode:'clike', label:'C'},
  cpp: {mode:{name:'clike',keywords:{}}, label:'C++'}, cc: {mode:'clike', label:'C++'},
  cs: {mode:'clike', label:'C#'},
  java: {mode:'clike', label:'Java'},
  php: {mode:'php', label:'PHP'},
  yml: {mode:'yaml', label:'YAML'}, yaml: {mode:'yaml', label:'YAML'},
  toml: {mode:'toml', label:'TOML'},
  diff: {mode:'diff', label:'Diff'}, patch: {mode:'diff', label:'Diff'},
  dockerfile: {mode:'dockerfile', label:'Dockerfile'},
  txt: {mode:'', label:'Plain Text'}, log: {mode:'', label:'Log'},
  '': {mode:'', label:'Plain Text'}
};

const ALL_LANGUAGES = Object.values(LANG_MAP).reduce((acc, v) => {
  if (!acc.find(x => x.label === v.label)) acc.push(v);
  return acc;
}, []).sort((a,b) => a.label.localeCompare(b.label));

// ── State ─────────────────────────────────────────────────────────────────────
let state = {
  tabs: [],
  activeId: null,
  theme: null,
  settings: {},
  findOpen: false,
  replaceOpen: false,
  zenMode: false,
  autoSaveTimer: null,
  findMarks: [],
  scrollAnnotation: null
};

const DEFAULT_SETTINGS = {
  theme: 'dark-plus',
  fontSize: 14,
  fontFamily: "Menlo, 'Cascadia Code', 'Fira Code', Consolas, 'Courier New', monospace",
  tabSize: 2,
  insertSpaces: true,
  lineNumbers: true,
  wordWrap: false,
  lineHeight: 1.6,
  matchBrackets: true,
  closeBrackets: true,
  highlightActiveLine: true,
  experimental: {
    vimMode: false,
    autoSave: false,
    autoSaveDelay: 2000,
    codeFolding: true,
    showInvisibles: false,
    trailingSpace: true,
    sessionRestore: true,
    liveWordCount: false,
    zenMode: false,
    typewriterMode: false
  }
};

// ── DOM helpers ───────────────────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const el = (tag, attrs = {}, ...children) => {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  });
  children.forEach(c => e.append(typeof c === 'string' ? document.createTextNode(c) : c));
  return e;
};

// ── Notifications ─────────────────────────────────────────────────────────────
function notify(msg, type = 'info', duration = 3000) {
  const n = el('div', {class: `notif ${type}`}, msg);
  $('#notifications').appendChild(n);
  setTimeout(() => {
    n.style.animation = 'notif-out 0.2s ease forwards';
    setTimeout(() => n.remove(), 200);
  }, duration);
}

// ── Theme system ──────────────────────────────────────────────────────────────
function themeToCSS(t) {
  const e = t.editor, u = t.ui;
  return `
:root {
  --bg:${u.bg};--bg2:${u.bg2};--bg3:${u.bg3};--bg4:${u.bg4};
  --tab-bar:${u.tabBar};--tab-active:${u.tabActive};--tab-hover:${u.tabHover};
  --tab-text:${u.tabText};--tab-active-text:${u.tabActiveText};--tab-border:${u.bg2};
  --border:${u.border};--text:${u.text};--text-muted:${u.textMuted};--text-dim:${u.textMuted};
  --accent:${u.accent};--accent2:${u.btn};--accent-hover:${u.btnHover};
  --status-bg:${u.statusBg};--status-text:${u.statusText};
  --find-bg:${u.findBg};--btn:${u.btn};--btn-hover:${u.btnHover};--btn-text:${u.btnText};
  --input-bg:${u.inputBg};--input-text:${u.inputText};--input-border:${u.inputBorder};
  --input-focus:${u.accent};--scrollbar:${u.scroll};--scrollbar-hover:${u.scroll}cc;
  --home-card:${u.bg2};--home-accent:${u.accent};--kbd-bg:${u.bg3};--kbd-border:${u.inputBorder};
  --experimental:${u.experimental};--cm-bg:${e.bg};
}
.cm-s-notium-theme.CodeMirror{background:${e.bg};color:${e.fg}}
.cm-s-notium-theme .CodeMirror-cursor{border-left:2px solid ${e.cursor}}
.cm-s-notium-theme .CodeMirror-selected,.cm-s-notium-theme .CodeMirror-line::selection,.cm-s-notium-theme .CodeMirror-line>span::selection,.cm-s-notium-theme .CodeMirror-line>span>span::selection{background:${e.sel}}
.cm-s-notium-theme .CodeMirror-gutters{background:${e.gutter};border-right:1px solid ${u.border}}
.cm-s-notium-theme .CodeMirror-linenumber{color:${e.gutterFg}}
.cm-s-notium-theme .CodeMirror-activeline-background{background:${e.lineHL}}
.cm-s-notium-theme .CodeMirror-matchingbracket{color:${e.bracket}!important;text-decoration:underline;font-weight:bold}
.cm-s-notium-theme .cm-keyword{color:${e.keyword}}
.cm-s-notium-theme .cm-atom{color:${e.keyword}}
.cm-s-notium-theme .cm-number{color:${e.number}}
.cm-s-notium-theme .cm-def{color:${e.def}}
.cm-s-notium-theme .cm-variable{color:${e.variable}}
.cm-s-notium-theme .cm-variable-2{color:${e.variable2}}
.cm-s-notium-theme .cm-variable-3,.cm-s-notium-theme .cm-type{color:${e.type}}
.cm-s-notium-theme .cm-property{color:${e.prop}}
.cm-s-notium-theme .cm-operator{color:${e.op}}
.cm-s-notium-theme .cm-comment{color:${e.comment};font-style:italic}
.cm-s-notium-theme .cm-string{color:${e.string}}
.cm-s-notium-theme .cm-string-2{color:${e.string2}}
.cm-s-notium-theme .cm-meta{color:${e.meta}}
.cm-s-notium-theme .cm-qualifier{color:${e.meta}}
.cm-s-notium-theme .cm-builtin{color:${e.builtin}}
.cm-s-notium-theme .cm-bracket{color:${e.bracket}}
.cm-s-notium-theme .cm-tag{color:${e.tag}}
.cm-s-notium-theme .cm-attribute{color:${e.attr}}
.cm-s-notium-theme .cm-hr{color:${e.comment}}
.cm-s-notium-theme .cm-link{color:${e.string};text-decoration:underline}
.cm-s-notium-theme .cm-error{color:${e.error}}
.cm-s-notium-theme .cm-invalidchar{color:${e.error}}
.cm-s-notium-theme .CodeMirror-foldmarker{color:${u.accent}}
.cm-s-notium-theme .CodeMirror-foldgutter-open,.cm-s-notium-theme .CodeMirror-foldgutter-folded{color:${e.gutterFg}}
`;
}

function applyTheme(theme) {
  state.theme = theme;
  let styleEl = document.getElementById('notium-theme-css');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'notium-theme-css';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = themeToCSS(theme);

  // Update all open editors
  state.tabs.forEach(tab => {
    if (tab.cm) tab.cm.setOption('theme', 'notium-theme');
  });

  // Rebuild swatches in home page
  renderHomeThemeSwatches();
}

function makeSwatchSVG(t) {
  const e = t.editor;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 80 54">
    <rect width="80" height="54" fill="${e.bg}"/>
    <rect width="12" height="54" fill="${e.gutter}"/>
    <rect x="16" y="7" width="18" height="2.5" rx="1" fill="${e.keyword}"/>
    <rect x="36" y="7" width="14" height="2.5" rx="1" fill="${e.variable}"/>
    <rect x="52" y="7" width="10" height="2.5" rx="1" fill="${e.fg}" opacity="0.6"/>
    <rect x="16" y="14" width="30" height="2.5" rx="1" fill="${e.comment}" opacity="0.9"/>
    <rect x="16" y="21" width="10" height="2.5" rx="1" fill="${e.fn}"/>
    <rect x="28" y="21" width="4" height="2.5" rx="1" fill="${e.op}" opacity="0.7"/>
    <rect x="34" y="21" width="20" height="2.5" rx="1" fill="${e.string}"/>
    <rect x="16" y="28" width="8" height="2.5" rx="1" fill="${e.keyword}"/>
    <rect x="26" y="28" width="12" height="2.5" rx="1" fill="${e.number}"/>
    <rect x="40" y="28" width="16" height="2.5" rx="1" fill="${e.type}"/>
    <rect x="16" y="35" width="22" height="2.5" rx="1" fill="${e.fn}"/>
    <rect x="40" y="35" width="8" height="2.5" rx="1" fill="${e.builtin}"/>
    <rect x="16" y="42" width="12" height="2.5" rx="1" fill="${e.prop}"/>
    <rect x="30" y="42" width="18" height="2.5" rx="1" fill="${e.string2}"/>
  </svg>`;
}

// ── Settings ──────────────────────────────────────────────────────────────────
async function loadSettings() {
  const saved = await api.getSettings();
  state.settings = Object.assign({}, DEFAULT_SETTINGS, saved || {});
  state.settings.experimental = Object.assign(
    {}, DEFAULT_SETTINGS.experimental,
    (saved && saved.experimental) || {}
  );
  // Restore saved theme data (custom or built-in) so it persists across restarts
  if (saved && saved._themeData) {
    state._savedThemeData = saved._themeData;
  }
}

async function persistSettings() {
  // Bundle current theme data so custom themes survive restarts
  const toSave = Object.assign({}, state.settings, { _themeData: state.theme });
  await api.saveSettings(toSave);
}

function applySettingsToEditor(cm) {
  if (!cm) return;
  const s = state.settings;
  const ex = s.experimental;
  cm.setOption('lineNumbers', s.lineNumbers);
  cm.setOption('tabSize', s.tabSize);
  cm.setOption('indentWithTabs', !s.insertSpaces);
  cm.setOption('indentUnit', s.tabSize);
  cm.setOption('lineWrapping', s.wordWrap);
  cm.setOption('matchBrackets', s.matchBrackets);
  cm.setOption('autoCloseBrackets', s.closeBrackets);
  cm.setOption('styleActiveLine', s.highlightActiveLine);
  cm.setOption('showTrailingSpace', ex.trailingSpace);
  cm.setOption('theme', 'notium-theme');
  cm.setOption('keyMap', ex.vimMode ? 'vim' : 'default');

  const gutters = ['CodeMirror-linenumbers'];
  if (ex.codeFolding) gutters.push('CodeMirror-foldgutter');
  cm.setOption('gutters', gutters);
  cm.setOption('foldGutter', ex.codeFolding);

  // CSS class approach for showing invisibles - avoids problematic regex literals
  cm.getWrapperElement().classList.toggle('show-invisibles', !!ex.showInvisibles);

  cm.getWrapperElement().style.fontSize = `${s.fontSize}px`;
  cm.getWrapperElement().style.fontFamily = s.fontFamily;
  cm.getWrapperElement().style.lineHeight = s.lineHeight;
  cm.refresh();
}

function applyAllEditorSettings() {
  state.tabs.forEach(t => applySettingsToEditor(t.cm));
  renderHomeThemeSwatches();
}

// ── Tab management ────────────────────────────────────────────────────────────
let tabIdCounter = 1;

function createTab({ title = 'Untitled', filePath = null, content = '', language = null } = {}) {
  const id = `tab-${tabIdCounter++}`;
  const lang = language || (filePath ? detectLang(filePath) : LANG_MAP['']);
  const tab = { id, title: title || 'Untitled', filePath, content, lang, modified: false, cm: null };
  state.tabs.push(tab);
  createEditorPane(tab);
  renderTabBar();
  scheduleSaveSession();
  return tab;
}

function activateTab(id) {
  const tab = state.tabs.find(t => t.id === id);
  if (!tab) return;
  state.activeId = id;

  // Show/hide panes
  $$('.editor-pane').forEach(p => p.classList.remove('active'));
  const pane = $(`#pane-${id}`);
  if (pane) pane.classList.add('active');

  // Create CM on first activation
  if (!tab.cm) initCM(tab);

  hideHomePage();
  renderTabBar();
  updateStatusBar();
  updateTitle();
  scheduleSaveSession();

  if (tab.cm) {
    tab.cm.refresh();
    tab.cm.focus();
  }
}

function closeTab(id) {
  const tab = state.tabs.find(t => t.id === id);
  if (!tab) return;

  const doClose = async () => {
    if (tab.modified) {
      const res = await api.confirm({
        title: 'Unsaved Changes',
        message: `"${tab.title}" has unsaved changes. Save before closing?`,
        buttons: ['Save', "Don't Save", 'Cancel']
      });
      if (res === 0) {
        const saved = await saveTab(tab);
        if (!saved) return;
      } else if (res === 2) return;
    }
    removeTab(id);
  };
  doClose();
}

function removeTab(id) {
  const idx = state.tabs.findIndex(t => t.id === id);
  if (idx === -1) return;
  const pane = $(`#pane-${id}`);
  if (pane) pane.remove();
  state.tabs.splice(idx, 1);

  if (state.tabs.length === 0) {
    state.activeId = null;
    showHomePage();
  } else if (state.activeId === id) {
    const nextTab = state.tabs[Math.min(idx, state.tabs.length - 1)];
    activateTab(nextTab.id);
  }
  renderTabBar();
  updateTitle();
  scheduleSaveSession();
}

let _dragSrcId = null;

function renderTabBar() {
  const container = $('#tabs');
  container.innerHTML = '';
  state.tabs.forEach(tab => {
    const icon = tab.filePath ? langIcon(tab.lang.label) : '📄';
    const tabEl = el('div', {
      class: `tab${tab.id === state.activeId ? ' active' : ''}${tab.modified ? ' modified' : ''}`,
      title: tab.filePath || tab.title,
      onclick: () => activateTab(tab.id)
    },
      el('span', {class:'tab-icon'}, icon),
      el('span', {class:'tab-name'}, tab.title),
      el('button', {class:'tab-close', title:'Close',
        onclick: e => { e.stopPropagation(); closeTab(tab.id); }
      }, '✕')
    );

    // ── Drag-to-reorder ──────────────────────────────────────
    tabEl.draggable = true;
    tabEl.addEventListener('dragstart', e => {
      _dragSrcId = tab.id;
      e.dataTransfer.effectAllowed = 'move';
      setTimeout(() => tabEl.classList.add('dragging'), 0);
    });
    tabEl.addEventListener('dragend', () => {
      _dragSrcId = null;
      $$('.tab').forEach(t => t.classList.remove('dragging', 'drag-over'));
    });
    tabEl.addEventListener('dragover', e => {
      e.preventDefault();
      if (_dragSrcId && _dragSrcId !== tab.id) {
        $$('.tab').forEach(t => t.classList.remove('drag-over'));
        tabEl.classList.add('drag-over');
      }
    });
    tabEl.addEventListener('dragleave', () => tabEl.classList.remove('drag-over'));
    tabEl.addEventListener('drop', e => {
      e.preventDefault();
      if (_dragSrcId && _dragSrcId !== tab.id) {
        const fromIdx = state.tabs.findIndex(t => t.id === _dragSrcId);
        const toIdx   = state.tabs.findIndex(t => t.id === tab.id);
        const [moved] = state.tabs.splice(fromIdx, 1);
        state.tabs.splice(toIdx, 0, moved);
        renderTabBar();
        scheduleSaveSession();
      }
    });

    // ── Tab right-click context menu ─────────────────────────
    tabEl.addEventListener('contextmenu', e => {
      e.preventDefault();
      e.stopPropagation();
      state._ctxTabId = tab.id;
      api.showContextMenu([
        { id: 'tab-close',        label: 'Close Tab' },
        { id: 'tab-close-others', label: 'Close Other Tabs',  enabled: state.tabs.length > 1 },
        { id: 'tab-close-all',    label: 'Close All Tabs' },
        { type: 'separator' },
        { id: 'tab-copy-path',    label: 'Copy File Path',    enabled: !!tab.filePath },
        { id: 'tab-reveal',       label: 'Reveal in Finder',  enabled: !!tab.filePath }
      ]);
    });

    container.appendChild(tabEl);
  });
}

function getActiveTab() { return state.tabs.find(t => t.id === state.activeId); }
function getActiveCM() { const t = getActiveTab(); return t ? t.cm : null; }

// ── Language detection ────────────────────────────────────────────────────────
function detectLang(filePath) {
  if (!filePath) return LANG_MAP[''];
  const ext = filePath.split('.').pop().toLowerCase();
  return LANG_MAP[ext] || LANG_MAP[''];
}

function langIcon(label) {
  const icons = {
    'JavaScript':'🟨','TypeScript':'🔷','JSX':'⚛','TSX':'⚛','Python':'🐍',
    'HTML':'🌐','CSS':'🎨','SCSS':'🎨','Less':'🎨','JSON':'{ }','Markdown':'📝',
    'XML':'📋','Shell':'💻','Bash':'💻','SQL':'🗄','Ruby':'💎','Go':'🐹',
    'Rust':'🦀','C':'©','C++':'➕','C#':'♯','Java':'☕','PHP':'🐘',
    'YAML':'📐','TOML':'⚙','Diff':'±','Dockerfile':'🐳','Plain Text':'📄'
  };
  return icons[label] || '📄';
}

// ── Editor (CodeMirror) ───────────────────────────────────────────────────────
function createEditorPane(tab) {
  const pane = el('div', {class:'editor-pane', id:`pane-${tab.id}`});
  $('#editor-area').appendChild(pane);
}

function initCM(tab) {
  const pane = $(`#pane-${tab.id}`);
  if (!pane || tab.cm) return;
  const s = state.settings, ex = s.experimental;

  const gutters = ['CodeMirror-linenumbers'];
  if (ex.codeFolding) gutters.push('CodeMirror-foldgutter');

  const cm = CodeMirror(pane, {
    value: tab.content,
    mode: tab.lang.mode || '',
    theme: 'notium-theme',
    lineNumbers: s.lineNumbers,
    tabSize: s.tabSize,
    indentUnit: s.tabSize,
    indentWithTabs: !s.insertSpaces,
    lineWrapping: s.wordWrap,
    matchBrackets: s.matchBrackets,
    autoCloseBrackets: s.closeBrackets,
    styleActiveLine: s.highlightActiveLine,
    foldGutter: ex.codeFolding,
    gutters,
    showTrailingSpace: ex.trailingSpace,
    keyMap: ex.vimMode ? 'vim' : 'default',
    extraKeys: buildExtraKeys(),
    cursorScrollMargin: 10,
    undoDepth: 200,
    dragDrop: true,
    allowDropFileTypes: null,
    scrollbarStyle: 'native',
    highlightSelectionMatches: { showToken: /\w/, annotateScrollbar: true, delay: 100 }
  });

  cm.getWrapperElement().style.fontSize = `${s.fontSize}px`;
  cm.getWrapperElement().style.fontFamily = s.fontFamily;
  cm.getWrapperElement().style.lineHeight = s.lineHeight;
  cm.setSize('100%', '100%');

  cm.on('change', () => {
    const content = cm.getValue();
    if (content !== tab.content) {
      tab.content = content;
      if (!tab.modified) {
        tab.modified = true;
        renderTabBar();
      }
      scheduleAutoSave(tab);
    }
    updateStatusBar();
  });

  cm.on('cursorActivity', () => {
    updateStatusBar();
    if (state.settings.experimental.typewriterMode) typewriterScroll(cm);
  });

  cm.on('focus', () => updateStatusBar());

  // Drag-drop files onto editor
  cm.on('drop', (_, e) => {
    if (e.dataTransfer.files.length) {
      e.preventDefault();
      [...e.dataTransfer.files].forEach(f => openFileByPath(f.path));
    }
  });

  // Editor right-click context menu
  cm.getWrapperElement().addEventListener('contextmenu', e => {
    e.preventDefault();
    const hasSel = cm.somethingSelected();
    state._ctxCM = cm;
    api.showContextMenu([
      { id: 'cut',    label: 'Cut',        enabled: hasSel, accelerator: 'CmdOrCtrl+X' },
      { id: 'copy',   label: 'Copy',       enabled: hasSel, accelerator: 'CmdOrCtrl+C' },
      { id: 'paste',  label: 'Paste',                       accelerator: 'CmdOrCtrl+V' },
      { id: 'selall', label: 'Select All',                  accelerator: 'CmdOrCtrl+A' },
      { type: 'separator' },
      { id: 'find',    label: 'Find…',          accelerator: 'CmdOrCtrl+F' },
      { id: 'replace', label: 'Find & Replace…', accelerator: 'CmdOrCtrl+H' },
      { type: 'separator' },
      { id: 'comment', label: 'Toggle Comment', accelerator: 'CmdOrCtrl+/' },
      { id: 'format',  label: 'Format Selection', enabled: hasSel }
    ]);
  });

  tab.cm = cm;
  applySettingsToEditor(cm);
  return cm;
}

function buildExtraKeys() {
  return {
    'Ctrl-/': cm => cm.execCommand('toggleComment'),
    'Cmd-/': cm => cm.execCommand('toggleComment'),
    'Alt-Up': cm => moveLineUp(cm),
    'Alt-Down': cm => moveLineDown(cm),
    'Ctrl-D': cm => duplicateLine(cm),
    'Cmd-D': cm => duplicateLine(cm),
    'Tab': cm => {
      if (cm.somethingSelected()) {
        cm.indentSelection('add');
      } else {
        const s = state.settings;
        if (s.insertSpaces) cm.replaceSelection(' '.repeat(s.tabSize));
        else cm.execCommand('insertTab');
      }
    },
    'Shift-Tab': cm => cm.indentSelection('subtract'),
    'Ctrl-L': () => showGotoLine(),
    'Cmd-L': () => showGotoLine(),
    'F11': () => toggleZenMode(),
    'Escape': () => {
      if (state.findOpen) closeFindBar();
    }
  };
}

function moveLineUp(cm) {
  const cur = cm.getCursor();
  if (cur.line === 0) return;
  const lineText = cm.getLine(cur.line);
  const prevText = cm.getLine(cur.line - 1);
  cm.replaceRange(lineText + '\n' + prevText,
    {line: cur.line-1, ch:0}, {line: cur.line, ch: cm.getLine(cur.line).length});
  cm.setCursor({line: cur.line - 1, ch: cur.ch});
}

function moveLineDown(cm) {
  const cur = cm.getCursor();
  if (cur.line === cm.lastLine()) return;
  const lineText = cm.getLine(cur.line);
  const nextText = cm.getLine(cur.line + 1);
  cm.replaceRange(nextText + '\n' + lineText,
    {line: cur.line, ch:0}, {line: cur.line+1, ch: cm.getLine(cur.line+1).length});
  cm.setCursor({line: cur.line + 1, ch: cur.ch});
}

function duplicateLine(cm) {
  const cur = cm.getCursor();
  const line = cm.getLine(cur.line);
  cm.replaceRange('\n' + line, {line: cur.line, ch: line.length});
}

function typewriterScroll(cm) {
  const cur = cm.cursorCoords(true, 'local');
  const scrollInfo = cm.getScrollInfo();
  const target = cur.top - (scrollInfo.clientHeight / 2);
  cm.scrollTo(null, target);
}

// ── File operations ───────────────────────────────────────────────────────────
async function newFile() {
  const tab = createTab();
  activateTab(tab.id);
}

async function openFileByPath(filePath) {
  // Check if already open
  const existing = state.tabs.find(t => t.filePath === filePath);
  if (existing) { activateTab(existing.id); return; }

  const result = await api.readFile(filePath);
  if (!result.success) {
    notify(`Cannot open: ${result.error}`, 'error');
    return;
  }
  const lang = detectLang(filePath);
  const title = filePath.split('/').pop().split('\\').pop();
  const tab = createTab({ title, filePath, content: result.content, language: lang });
  activateTab(tab.id);
  refreshHomeRecent();
}

async function saveTab(tab) {
  if (!tab) return false;
  if (tab.filePath) {
    const content = tab.cm ? tab.cm.getValue() : tab.content;
    const res = await api.saveFile({ filePath: tab.filePath, content });
    if (res.success) {
      tab.content = content;
      tab.modified = false;
      renderTabBar();
      notify(`Saved: ${tab.title}`, 'success');
      return true;
    } else {
      notify(`Save failed: ${res.error}`, 'error');
      return false;
    }
  } else {
    return saveTabAs(tab);
  }
}

async function saveTabAs(tab) {
  if (!tab) return false;
  const res = await api.saveFileAs({ defaultPath: tab.title });
  if (res.canceled || !res.filePath) return false;
  const content = tab.cm ? tab.cm.getValue() : tab.content;
  const saveRes = await api.saveFile({ filePath: res.filePath, content });
  if (saveRes.success) {
    tab.filePath = res.filePath;
    tab.title = res.filePath.split('/').pop().split('\\').pop();
    tab.lang = detectLang(res.filePath);
    tab.content = content;
    tab.modified = false;
    if (tab.cm) tab.cm.setOption('mode', tab.lang.mode || '');
    renderTabBar();
    updateStatusBar();
    updateTitle();
    notify(`Saved: ${tab.title}`, 'success');
    refreshHomeRecent();
    return true;
  } else {
    notify(`Save failed: ${saveRes.error}`, 'error');
    return false;
  }
}

async function saveAllTabs() {
  const modified = state.tabs.filter(t => t.modified);
  if (!modified.length) { notify('All files saved', 'success'); return; }
  for (const tab of modified) await saveTab(tab);
}

// ── Auto save ─────────────────────────────────────────────────────────────────
function scheduleAutoSave(tab) {
  if (!state.settings.experimental.autoSave) return;
  if (!tab.filePath) return;
  clearTimeout(tab._autoSaveTimer);
  tab._autoSaveTimer = setTimeout(async () => {
    if (tab.modified && tab.filePath) {
      const content = tab.cm ? tab.cm.getValue() : tab.content;
      const res = await api.saveFile({ filePath: tab.filePath, content });
      if (res.success) {
        tab.content = content;
        tab.modified = false;
        renderTabBar();
      }
    }
  }, state.settings.experimental.autoSaveDelay);
}

// ── Status bar ────────────────────────────────────────────────────────────────
function updateStatusBar() {
  const tab = getActiveTab();
  const cm = tab ? tab.cm : null;

  if (!cm || !tab) {
    $('#st-cursor').textContent = 'Ln 1, Col 1';
    $('#st-lang').textContent = 'Plain Text';
    $('#st-lines').textContent = '0 lines';
    return;
  }

  const cur = cm.getCursor();
  $('#st-cursor').textContent = `Ln ${cur.line + 1}, Col ${cur.ch + 1}`;

  const sel = cm.getSelection();
  if (sel.length > 0) {
    $('#st-sel').textContent = `${sel.length} sel`;
    $('#st-sel').classList.remove('hidden');
    $('#st-sep-sel').classList.remove('hidden');
  } else {
    $('#st-sel').classList.add('hidden');
    $('#st-sep-sel').classList.add('hidden');
  }

  $('#st-lang').textContent = tab.lang.label || 'Plain Text';
  $('#st-indent').textContent = state.settings.insertSpaces
    ? `Spaces: ${state.settings.tabSize}`
    : `Tab Size: ${state.settings.tabSize}`;

  const lineCount = cm.lineCount();
  $('#st-lines').textContent = `${lineCount} ${lineCount === 1 ? 'line' : 'lines'}`;

  if (state.settings.experimental.liveWordCount) {
    const words = cm.getValue().trim() ? cm.getValue().trim().split(/\s+/).length : 0;
    $('#st-words').textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
    $('#st-words').classList.remove('hidden');
    $('#st-sep-words').classList.remove('hidden');
  } else {
    $('#st-words').classList.add('hidden');
    $('#st-sep-words').classList.add('hidden');
  }

  // Detect line endings
  const content = cm.getValue();
  const eol = content.includes('\r\n') ? 'CRLF' : (content.includes('\r') ? 'CR' : 'LF');
  $('#st-eol').textContent = eol;
}

function updateTitle() {
  const tab = getActiveTab();
  if (tab) {
    api.setTitle(`${tab.modified ? '● ' : ''}${tab.title} — Notium`);
  } else {
    api.setTitle('Notium');
  }
}

// ── Home page ─────────────────────────────────────────────────────────────────
function showHomePage() {
  $('#home-page').classList.remove('hidden');
  refreshHomeRecent();
  renderHomeThemeSwatches();
}

function hideHomePage() {
  $('#home-page').classList.add('hidden');
}

async function refreshHomeRecent() {
  const files = await api.getRecentFiles();
  const list = $('#home-recent');
  list.innerHTML = '';
  if (!files.length) {
    list.innerHTML = '<li class="home-recent-empty">No recent files</li>';
    return;
  }
  files.slice(0, 8).forEach(fp => {
    const name = fp.split('/').pop().split('\\').pop();
    const dir = fp.substring(0, fp.length - name.length - 1);
    const item = el('li', {class:'home-recent-item', onclick: () => openFileByPath(fp)},
      el('span', {class:'home-recent-name'}, name),
      el('span', {class:'home-recent-path'}, dir)
    );
    list.appendChild(item);
  });
}

function renderHomeThemeSwatches() {
  const container = $('#home-theme-swatches');
  if (!container) return;
  container.innerHTML = '';
  const currentThemeName = state.settings.theme;

  Object.entries(THEMES).forEach(([key, theme]) => {
    const swatch = el('div', {class:`theme-swatch${key === currentThemeName ? ' active' : ''}`,
      onclick: () => selectTheme(key)});
    const preview = el('div', {class:'theme-swatch-preview'});
    preview.innerHTML = makeSwatchSVG(theme);
    const name = el('span', {class:'theme-swatch-name'}, theme.name);
    swatch.appendChild(preview);
    swatch.appendChild(name);
    container.appendChild(swatch);
  });
}

// ── Find & Replace ────────────────────────────────────────────────────────────
let findSearchState = { query: '', marks: [], cursor: null };

function openFindBar(withReplace = false) {
  state.findOpen = true;
  $('#find-bar').classList.remove('hidden');
  $('#replace-group').style.display = withReplace ? 'flex' : 'none';
  state.replaceOpen = withReplace;

  const input = $('#find-input');
  const cm = getActiveCM();
  if (cm && cm.somethingSelected()) {
    input.value = cm.getSelection();
  }
  input.focus();
  input.select();
  performSearch();
}

function closeFindBar() {
  state.findOpen = false;
  $('#find-bar').classList.add('hidden');
  clearSearchMarks();
  const cm = getActiveCM();
  if (cm) cm.focus();
}

function clearSearchMarks() {
  findSearchState.marks.forEach(m => m.clear());
  findSearchState.marks = [];
  if (findSearchState.scrollAnnotation) {
    try { findSearchState.scrollAnnotation.clear(); } catch(e) {}
    findSearchState.scrollAnnotation = null;
  }
  $('#find-count').textContent = '';
  $('#find-count').classList.remove('no-match');
  $('#find-input').classList.remove('error');
}

function buildSearchQuery() {
  const raw = $('#find-input').value;
  if (!raw) return null;
  const caseSensitive = $('#fc-case').classList.contains('active');
  const isRegex = $('#fc-regex').classList.contains('active');
  const wholeWord = $('#fc-word').classList.contains('active');
  try {
    if (isRegex) {
      return new RegExp(raw, caseSensitive ? '' : 'i');
    }
    let escaped = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (wholeWord) escaped = `\\b${escaped}\\b`;
    return new RegExp(escaped, caseSensitive ? '' : 'i');
  } catch (e) {
    return null;
  }
}

function performSearch() {
  clearSearchMarks();
  const cm = getActiveCM();
  if (!cm) return;
  const query = buildSearchQuery();
  const raw = $('#find-input').value;
  if (!raw) return;
  if (!query) {
    $('#find-input').classList.add('error');
    $('#find-count').textContent = 'Invalid regex';
    $('#find-count').classList.add('no-match');
    return;
  }

  const content = cm.getValue();
  const positions = [];
  let match;
  const re = new RegExp(query.source, query.flags.replace('g','') + 'g');
  while ((match = re.exec(content)) !== null) {
    const from = cm.posFromIndex(match.index);
    const to = cm.posFromIndex(match.index + match[0].length);
    positions.push({from, to});
    if (positions.length > 2000) break; // safety cap
  }

  positions.forEach(({from, to}) => {
    findSearchState.marks.push(cm.markText(from, to, {className:'cm-searching'}));
  });

  const count = positions.length;
  if (count === 0) {
    $('#find-count').textContent = 'No results';
    $('#find-count').classList.add('no-match');
  } else {
    $('#find-count').textContent = `${count} match${count === 1 ? '' : 'es'}`;
    $('#find-count').classList.remove('no-match');
    findNext(true);
  }
}

function findNext(fromStart = false) {
  const cm = getActiveCM();
  if (!cm) return;
  const query = buildSearchQuery();
  if (!query) return;

  const start = fromStart ? {line:0,ch:0} : cm.getCursor('to');
  const cursor = cm.getSearchCursor(query, start, {caseFold: false});

  if (cursor.findNext()) {
    cm.setSelection(cursor.from(), cursor.to());
    cm.scrollIntoView({from:cursor.from(), to:cursor.to()}, 50);
  } else {
    const cursor2 = cm.getSearchCursor(query, {line:0,ch:0});
    if (cursor2.findNext()) {
      cm.setSelection(cursor2.from(), cursor2.to());
      cm.scrollIntoView({from:cursor2.from(), to:cursor2.to()}, 50);
    }
  }
}

function findPrev() {
  const cm = getActiveCM();
  if (!cm) return;
  const query = buildSearchQuery();
  if (!query) return;
  const cursor = cm.getSearchCursor(query, cm.getCursor('from'));
  if (cursor.findPrevious()) {
    cm.setSelection(cursor.from(), cursor.to());
    cm.scrollIntoView({from:cursor.from(), to:cursor.to()}, 50);
  } else {
    const cursor2 = cm.getSearchCursor(query, {line:cm.lastLine(),ch:0});
    if (cursor2.findPrevious()) {
      cm.setSelection(cursor2.from(), cursor2.to());
      cm.scrollIntoView({from:cursor2.from(), to:cursor2.to()}, 50);
    }
  }
}

function replaceOne() {
  const cm = getActiveCM();
  if (!cm) return;
  const query = buildSearchQuery();
  const replacement = $('#replace-input').value;
  if (!query) return;
  const sel = cm.getSelection();
  if (sel && query.test(sel)) {
    cm.replaceSelection(replacement);
    findNext();
  } else {
    findNext();
  }
}

function replaceAll() {
  const cm = getActiveCM();
  if (!cm) return;
  const query = buildSearchQuery();
  const replacement = $('#replace-input').value;
  if (!query) return;

  const cursor = cm.getSearchCursor(query, {line:0,ch:0});
  let count = 0;
  cm.operation(() => {
    while (cursor.findNext()) {
      cursor.replace(replacement);
      count++;
    }
  });
  clearSearchMarks();
  notify(`Replaced ${count} occurrence${count === 1 ? '' : 's'}`, count > 0 ? 'success' : 'info');
}

// ── Zoom ──────────────────────────────────────────────────────────────────────
function zoomIn() {
  state.settings.fontSize = Math.min(state.settings.fontSize + 1, 36);
  applyAllEditorSettings();
}
function zoomOut() {
  state.settings.fontSize = Math.max(state.settings.fontSize - 1, 8);
  applyAllEditorSettings();
}
function zoomReset() {
  state.settings.fontSize = DEFAULT_SETTINGS.fontSize;
  applyAllEditorSettings();
}

// ── Zen Mode ──────────────────────────────────────────────────────────────────
function toggleZenMode() {
  state.zenMode = !state.zenMode;
  document.body.classList.toggle('zen-mode', state.zenMode);
  const cm = getActiveCM();
  if (cm) setTimeout(() => cm.refresh(), 50);
  if (state.zenMode) {
    notify('Zen Mode — press Esc or ⌘⇧Z to exit', 'info', 4000);
  }
}

// ── Go to Line ────────────────────────────────────────────────────────────────
function showGotoLine() {
  $('#goto-overlay').classList.remove('hidden');
  const input = $('#goto-input');
  input.value = '';
  input.focus();
}
function gotoLine() {
  const n = parseInt($('#goto-input').value, 10);
  if (isNaN(n)) return;
  const cm = getActiveCM();
  if (!cm) return;
  const line = Math.max(0, Math.min(n - 1, cm.lastLine()));
  cm.setCursor({ line, ch: 0 });
  cm.scrollIntoView({ line, ch: 0 }, 100);
  cm.focus();
  $('#goto-overlay').classList.add('hidden');
}

// ── Command Palette ───────────────────────────────────────────────────────────
const COMMANDS = [
  { label: 'New File',             kbd: '⌘N',  action: () => newFile() },
  { label: 'Open File…',           kbd: '⌘O',  action: () => api.on && window._openFileMenu() },
  { label: 'Save',                 kbd: '⌘S',  action: () => saveTab(getActiveTab()) },
  { label: 'Save As…',             kbd: '⌘⇧S', action: () => saveTabAs(getActiveTab()) },
  { label: 'Save All',             kbd: '⌘⌥S', action: () => saveAllTabs() },
  { label: 'Close Tab',            kbd: '⌘W',  action: () => { const t=getActiveTab(); if(t) closeTab(t.id); } },
  { label: 'Find',                 kbd: '⌘F',  action: () => openFindBar(false) },
  { label: 'Find & Replace',       kbd: '⌘H',  action: () => openFindBar(true) },
  { label: 'Go to Line…',         kbd: '⌘L',  action: () => showGotoLine() },
  { label: 'Toggle Word Wrap',     kbd: '⌥Z',  action: () => { state.settings.wordWrap=!state.settings.wordWrap; applyAllEditorSettings(); persistSettings(); } },
  { label: 'Toggle Zen Mode',      kbd: '⌘⇧Z', action: () => toggleZenMode() },
  { label: 'Zoom In',              kbd: '⌘+',  action: () => zoomIn() },
  { label: 'Zoom Out',             kbd: '⌘-',  action: () => zoomOut() },
  { label: 'Reset Zoom',           kbd: '⌘0',  action: () => zoomReset() },
  { label: 'Settings',             kbd: '⌘,',  action: () => showSettings() },
  { label: 'Load Theme File…',     kbd: '',    action: () => window._loadThemeFile() },
  { label: 'Toggle Line Numbers',  kbd: '',    action: () => { state.settings.lineNumbers=!state.settings.lineNumbers; applyAllEditorSettings(); persistSettings(); } },
  { label: 'Toggle Vim Mode',      kbd: '',    action: () => { state.settings.experimental.vimMode=!state.settings.experimental.vimMode; applyAllEditorSettings(); persistSettings(); } },
  { label: 'Toggle Auto Save',     kbd: '',    action: () => { state.settings.experimental.autoSave=!state.settings.experimental.autoSave; persistSettings(); notify('Auto Save: '+(state.settings.experimental.autoSave?'on':'off')); } },
  { label: 'About Notium',         kbd: '',    action: () => $('#about-overlay').classList.remove('hidden') }
];

let paletteFiltered = [];
let paletteSelected = 0;

function showPalette() {
  $('#palette-overlay').classList.remove('hidden');
  const input = $('#palette-input');
  input.value = '';
  filterPalette('');
  input.focus();
}
function hidePalette() { $('#palette-overlay').classList.add('hidden'); }

function filterPalette(q) {
  const lower = q.toLowerCase();
  paletteFiltered = COMMANDS.filter(c => c.label.toLowerCase().includes(lower));
  paletteSelected = 0;
  renderPalette();
}

function renderPalette() {
  const list = $('#palette-list');
  list.innerHTML = '';
  paletteFiltered.forEach((cmd, i) => {
    const item = el('li', {class:`palette-item${i===paletteSelected?' selected':''}`,
      onclick: () => { hidePalette(); cmd.action(); }},
      el('span', {class:'palette-item-label'}, cmd.label),
      el('span', {class:'palette-item-kbd'}, cmd.kbd)
    );
    list.appendChild(item);
  });
}

// ── Settings Modal ────────────────────────────────────────────────────────────
let currentSection = 'general';

function showSettings(section = 'general') {
  currentSection = section;
  $('#settings-overlay').classList.remove('hidden');
  $$('.snav').forEach(b => b.classList.toggle('active', b.dataset.section === section));
  renderSettingsSection(section);
}

async function renderSettingsSection(section) {
  const content = $('#settings-content');
  const s = state.settings;
  const ex = s.experimental;

  const toggle = (id, val, onChange) => {
    const label = el('label', {class:'toggle'});
    const input = el('input', {type:'checkbox'});
    input.checked = val;
    input.onchange = () => onChange(input.checked);
    const track = el('span', {class:'toggle-track'});
    label.appendChild(input);
    label.appendChild(track);
    return el('div', {class:'setting-control'}, label);
  };

  const select = (id, val, options, onChange) => {
    const sel = el('select');
    options.forEach(([v,l]) => {
      const opt = el('option'); opt.value = v; opt.textContent = l;
      if (String(v) === String(val)) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = () => onChange(sel.value);
    return el('div', {class:'setting-control'}, sel);
  };

  const numberInput = (val, min, max, step, onChange) => {
    const inp = el('input', {type:'number'});
    inp.value = val; inp.min = min; inp.max = max; inp.step = step;
    inp.onchange = () => { onChange(parseFloat(inp.value)); };
    return el('div', {class:'setting-control'}, inp);
  };

  const row = (label, desc, control) => {
    const r = el('div', {class:'setting-row'});
    const info = el('div', {class:'setting-info'});
    info.appendChild(el('div', {class:'setting-label'}, label));
    if (desc) info.appendChild(el('div', {class:'setting-desc'}, desc));
    r.appendChild(info);
    r.appendChild(control);
    return r;
  };

  const group = (title, ...rows) => {
    const g = el('div', {class:'settings-group'});
    g.appendChild(el('div', {class:'settings-group-title'}, title));
    rows.forEach(r => g.appendChild(r));
    return g;
  };

  content.innerHTML = '';
  const save = () => persistSettings();

  if (section === 'general') {
    content.appendChild(group('Font',
      row('Font Family', 'Editor font family', (() => {
        const inp = document.createElement('input'); inp.type='text';
        inp.value = s.fontFamily;
        inp.onchange = () => { s.fontFamily = inp.value; applyAllEditorSettings(); save(); };
        return el('div', {class:'setting-control wide'}, inp);
      })()),
      row('Font Size', 'Editor font size in pixels', numberInput(s.fontSize,8,36,1,v => {s.fontSize=v;applyAllEditorSettings();save();})),
      row('Line Height', 'Line height multiplier', numberInput(s.lineHeight,1,3,0.1,v => {s.lineHeight=v;applyAllEditorSettings();save();}))
    ));
    content.appendChild(group('Indentation',
      row('Tab Size', 'Number of spaces per tab', numberInput(s.tabSize,1,8,1,v => {s.tabSize=v;applyAllEditorSettings();save();})),
      row('Insert Spaces', 'Use spaces instead of tabs', toggle('insertSpaces', s.insertSpaces, v => {s.insertSpaces=v;applyAllEditorSettings();save();}))
    ));
    content.appendChild(group('Behavior',
      row('Word Wrap', 'Wrap long lines', toggle('wordWrap', s.wordWrap, v => {s.wordWrap=v;applyAllEditorSettings();save();}))
    ));

  } else if (section === 'appearance') {
    content.appendChild(group('Display',
      row('Line Numbers', 'Show line numbers in gutter', toggle('lineNumbers', s.lineNumbers, v => {s.lineNumbers=v;applyAllEditorSettings();save();})),
      row('Highlight Active Line', 'Highlight the current line', toggle('hl', s.highlightActiveLine, v => {s.highlightActiveLine=v;applyAllEditorSettings();save();}))
    ));

  } else if (section === 'editor') {
    content.appendChild(group('Brackets',
      row('Match Brackets', 'Highlight matching brackets', toggle('mb', s.matchBrackets, v => {s.matchBrackets=v;applyAllEditorSettings();save();})),
      row('Auto Close Brackets', 'Auto-close brackets and quotes', toggle('cb', s.closeBrackets, v => {s.closeBrackets=v;applyAllEditorSettings();save();}))
    ));

  } else if (section === 'themes') {
    const themeGrid = el('div', {class:'theme-grid'});
    Object.entries(THEMES).forEach(([key, theme]) => {
      const swatch = el('div', {class:`settings-theme-swatch${key===s.theme?' active':''}`});
      const preview = el('div', {class:'swatch-preview'});
      preview.innerHTML = makeSwatchSVG(theme);
      const name = el('div', {class:'swatch-name'}, theme.name);
      swatch.appendChild(preview);
      swatch.appendChild(name);
      swatch.onclick = () => {
        selectTheme(key);
        $$('.settings-theme-swatch').forEach(sw => sw.classList.remove('active'));
        swatch.classList.add('active');
      };
      themeGrid.appendChild(swatch);
    });

    const themeSection = el('div', {class:'settings-group'});
    themeSection.appendChild(el('div', {class:'settings-group-title'}, 'Built-in Themes'));
    themeSection.appendChild(themeGrid);

    const actions = el('div', {class:'theme-actions'});
    const loadBtn = el('button', {class:'theme-btn'}, '📂 Load Theme File…');
    loadBtn.onclick = async () => {
      await window._loadThemeFile();
      showSettings('themes');
    };
    const exportBtn = el('button', {class:'theme-btn secondary'}, '💾 Export Current Theme');
    exportBtn.onclick = async () => {
      const res = await api.saveThemeFile({ theme: state.theme, name: state.theme.name });
      if (res.success) notify(`Theme saved: ${res.filePath.split('/').pop()}`, 'success');
    };
    actions.appendChild(loadBtn);
    actions.appendChild(exportBtn);
    themeSection.appendChild(actions);
    content.appendChild(themeSection);

    // User themes
    const userThemes = await api.listUserThemes();
    if (userThemes.length) {
      const userGroup = el('div', {class:'settings-group'});
      userGroup.appendChild(el('div', {class:'settings-group-title'}, 'Your Themes'));
      const list = el('ul', {class:'user-theme-list'});
      userThemes.forEach(ut => {
        const item = el('li', {class:'user-theme-item'});
        item.appendChild(el('span', {}, ut.name));
        item.appendChild(el('small', {}, ut.author));
        const applyBtn = el('button', {class:'user-theme-apply'}, 'Apply');
        applyBtn.onclick = async () => {
          const res = await api.readFile(ut.filePath);
          if (res.success) {
            try {
              const theme = JSON.parse(res.content);
              applyTheme(theme);
              state.settings.theme = '__custom__';
              save();
              showSettings('themes');
            } catch(e) {
              notify('Invalid theme file', 'error');
            }
          }
        };
        item.appendChild(applyBtn);
        list.appendChild(item);
      });
      userGroup.appendChild(list);
      content.appendChild(userGroup);
    }

  } else if (section === 'experimental') {
    const badge = el('span', {class:'experimental-badge'}, 'EXPERIMENTAL');
    const note = el('div', {class:'settings-group'});
    const desc = el('div', {class:'setting-desc', style:'margin-bottom:12px;color:var(--experimental)'});
    desc.appendChild(document.createTextNode('These features are under development and may change or be unstable. '));
    desc.appendChild(badge);
    note.appendChild(desc);
    content.appendChild(note);

    content.appendChild(group('Keybindings',
      row('Vim Mode', 'Enable Vim key bindings', toggle('vim', ex.vimMode, v => {ex.vimMode=v;applyAllEditorSettings();save();}))
    ));
    content.appendChild(group('Saving',
      row('Auto Save', 'Automatically save changes after a delay', toggle('as', ex.autoSave, v => {ex.autoSave=v;save();})),
      row('Auto Save Delay (ms)', 'Time to wait before auto-saving', numberInput(ex.autoSaveDelay,500,10000,500,v=>{ex.autoSaveDelay=v;save();}))
    ));
    content.appendChild(group('Display',
      row('Code Folding', 'Show fold gutters for code blocks', toggle('cf', ex.codeFolding, v => {ex.codeFolding=v;applyAllEditorSettings();save();})),
      row('Show Invisibles', 'Highlight whitespace characters', toggle('si', ex.showInvisibles, v => {ex.showInvisibles=v;applyAllEditorSettings();save();})),
      row('Trailing Whitespace', 'Highlight trailing whitespace', toggle('ts', ex.trailingSpace, v => {ex.trailingSpace=v;applyAllEditorSettings();save();})),
      row('Live Word Count', 'Show word count in status bar', toggle('wc', ex.liveWordCount, v => {ex.liveWordCount=v;updateStatusBar();save();}))
    ));
    content.appendChild(group('Editing',
      row('Typewriter Mode', 'Keep cursor vertically centered', toggle('tw', ex.typewriterMode, v => {ex.typewriterMode=v;save();}))
    ));
    content.appendChild(group('Session',
      row('Session Restore', 'Restore open files on relaunch', toggle('sr', ex.sessionRestore, v => {ex.sessionRestore=v;save();}))
    ));
  }
}

function selectTheme(key) {
  const theme = THEMES[key];
  if (!theme) return;
  state.settings.theme = key;
  applyTheme(theme);
  persistSettings();
  renderHomeThemeSwatches();
}

// ── Session ───────────────────────────────────────────────────────────────────
let _sessionSaveTimer = null;

async function saveSession() {
  if (!state.settings.experimental.sessionRestore) return;
  const session = state.tabs.map(t => ({
    title: t.title,
    filePath: t.filePath,
    content: t.filePath ? undefined : (t.cm ? t.cm.getValue() : t.content),
    lang: t.lang.label,
    active: t.id === state.activeId
  }));
  await api.saveSession(session);
}

// Debounced session save — called on tab open/close/activate so the
// saved state is always close to current even if the app is force-quit.
function scheduleSaveSession() {
  clearTimeout(_sessionSaveTimer);
  _sessionSaveTimer = setTimeout(() => saveSession(), 800);
}

async function restoreSession() {
  if (!state.settings.experimental.sessionRestore) return;
  const session = await api.getSession();
  if (!session || !session.length) return;
  let activeTab = null;
  for (const item of session) {
    let tab;
    if (item.filePath) {
      const res = await api.readFile(item.filePath);
      if (res.success) {
        const lang = detectLang(item.filePath);
        tab = createTab({ title: item.title, filePath: item.filePath, content: res.content, language: lang });
      }
    } else if (item.content !== undefined) {
      tab = createTab({ title: item.title, content: item.content });
    }
    if (tab && item.active) activeTab = tab;
  }
  if (activeTab) activateTab(activeTab.id);
  else if (state.tabs.length) activateTab(state.tabs[0].id);
}

// ── Language popup ────────────────────────────────────────────────────────────
let langPopupVisible = false;

function showLangPopup() {
  let popup = $('#lang-popup');
  if (!popup) {
    popup = el('div', {id:'lang-popup'});
    document.body.appendChild(popup);
  }
  popup.innerHTML = '';
  const tab = getActiveTab();
  const current = tab ? tab.lang.label : '';
  ALL_LANGUAGES.forEach(lang => {
    const item = el('div', {class:`lang-item${lang.label===current?' active':''}`,
      onclick: () => {
        const t = getActiveTab();
        if (t && t.cm) {
          t.lang = lang;
          t.cm.setOption('mode', lang.mode || '');
          updateStatusBar();
        }
        popup.classList.remove('visible');
        langPopupVisible = false;
      }
    }, lang.label);
    popup.appendChild(item);
  });
  popup.classList.add('visible');
  langPopupVisible = true;
}

// ── Context menu action handler ───────────────────────────────────────────────
function setupContextMenuHandler() {
  api.onContextMenuClick(id => {
    // Editor actions
    const cm = state._ctxCM;
    if (id === 'cut'    && cm) { document.execCommand('cut'); return; }
    if (id === 'copy'   && cm) { document.execCommand('copy'); return; }
    if (id === 'paste'  && cm) { document.execCommand('paste'); return; }
    if (id === 'selall' && cm) { cm.execCommand('selectAll'); return; }
    if (id === 'find')    { openFindBar(false); return; }
    if (id === 'replace') { openFindBar(true);  return; }
    if (id === 'comment' && cm) { cm.execCommand('toggleComment'); return; }
    if (id === 'format'  && cm) {
      // Basic indent-based format for selection
      cm.indentSelection('smart');
      return;
    }

    // Tab actions
    const tabId = state._ctxTabId;
    if (id === 'tab-close' && tabId) { closeTab(tabId); return; }
    if (id === 'tab-close-others' && tabId) {
      state.tabs.filter(t => t.id !== tabId).forEach(t => removeTab(t.id));
      return;
    }
    if (id === 'tab-close-all') { [...state.tabs].forEach(t => closeTab(t.id)); return; }
    if (id === 'tab-copy-path' && tabId) {
      const t = state.tabs.find(t => t.id === tabId);
      if (t && t.filePath) { api.writeClipboard(t.filePath); notify('Path copied', 'success', 1500); }
      return;
    }
    if (id === 'tab-reveal' && tabId) {
      const t = state.tabs.find(t => t.id === tabId);
      if (t && t.filePath) api.revealInFinder(t.filePath);
      return;
    }
  });
}

// ── Menu listeners ────────────────────────────────────────────────────────────
function setupMenuListeners() {
  api.on('menu:new-file', () => newFile());
  api.on('menu:save', () => saveTab(getActiveTab()));
  api.on('menu:save-as', () => saveTabAs(getActiveTab()));
  api.on('menu:save-all', () => saveAllTabs());
  api.on('menu:close-tab', () => { const t=getActiveTab(); if(t) closeTab(t.id); });
  api.on('menu:find', () => openFindBar(false));
  api.on('menu:replace', () => openFindBar(true));
  api.on('menu:find-next', () => findNext());
  api.on('menu:find-prev', () => findPrev());
  api.on('menu:toggle-comment', () => { const cm=getActiveCM(); if(cm) cm.execCommand('toggleComment'); });
  api.on('menu:goto-line', () => showGotoLine());
  api.on('menu:select-line', () => {
    const cm = getActiveCM(); if(!cm) return;
    const cur = cm.getCursor();
    cm.setSelection({line:cur.line,ch:0},{line:cur.line,ch:cm.getLine(cur.line).length});
  });
  api.on('menu:duplicate-line', () => { const cm=getActiveCM(); if(cm) duplicateLine(cm); });
  api.on('menu:zoom-in', () => zoomIn());
  api.on('menu:zoom-out', () => zoomOut());
  api.on('menu:zoom-reset', () => zoomReset());
  api.on('menu:toggle-wrap', () => { state.settings.wordWrap=!state.settings.wordWrap; applyAllEditorSettings(); persistSettings(); });
  api.on('menu:zen-mode', () => toggleZenMode());
  api.on('menu:settings', () => showSettings());
  api.on('menu:about', () => $('#about-overlay').classList.remove('hidden'));
  api.on('menu:command-palette', () => showPalette());
  api.on('file:opened', ({filePath, content}) => {
    const existing = state.tabs.find(t => t.filePath === filePath);
    if (existing) { activateTab(existing.id); return; }
    const lang = detectLang(filePath);
    const title = filePath.split('/').pop().split('\\').pop();
    const tab = createTab({ title, filePath, content, language: lang });
    activateTab(tab.id);
    refreshHomeRecent();
  });
}

// ── Close confirmation ────────────────────────────────────────────────────────
window._checkUnsaved = async () => {
  await saveSession();
  const modified = state.tabs.filter(t => t.modified);
  if (!modified.length) return true;
  const res = await api.confirm({
    title: 'Unsaved Changes',
    message: `You have ${modified.length} unsaved file${modified.length>1?'s':''}.\nSave before closing?`,
    buttons: ['Save All', "Don't Save", 'Cancel']
  });
  if (res === 0) { await saveAllTabs(); return true; }
  if (res === 1) return true;
  return false;
};

// Expose for home page buttons and zen exit strip
window._newFile = () => newFile();
window.toggleZenMode = toggleZenMode;
window._openFileMenu = () => {
  const dummy = document.createElement('input');
  dummy.type = 'file';
  dummy.onchange = async e => {
    for (const f of e.target.files) await openFileByPath(f.path);
  };
  dummy.click();
};
window._showSettings = () => showSettings();
window._loadThemeFile = async () => {
  const res = await api.loadThemeFile();
  if (res.success && res.theme) {
    try {
      if (!res.theme.editor || !res.theme.ui) throw new Error('Invalid theme format');
      applyTheme(res.theme);
      state.settings.theme = '__custom__';
      persistSettings();
      notify(`Theme applied: ${res.theme.name || 'Custom'}`, 'success');
    } catch (e) {
      notify('Invalid theme file: ' + e.message, 'error');
    }
  } else if (res.error) {
    notify('Theme load error: ' + res.error, 'error');
  }
};

// ── Drag & drop onto window ───────────────────────────────────────────────────
function setupDragDrop() {
  document.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
  document.addEventListener('drop', e => {
    e.preventDefault();
    if (e.dataTransfer.files.length) {
      [...e.dataTransfer.files].forEach(f => openFileByPath(f.path));
    }
  });
}

// ── Tab keyboard navigation ───────────────────────────────────────────────────
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', e => {
    const mod = e.metaKey || e.ctrlKey;

    // Escape: close modals / zen mode
    if (e.key === 'Escape') {
      if (!$('#settings-overlay').classList.contains('hidden')) { $('#settings-overlay').classList.add('hidden'); return; }
      if (!$('#about-overlay').classList.contains('hidden')) { $('#about-overlay').classList.add('hidden'); return; }
      if (!$('#goto-overlay').classList.contains('hidden')) { $('#goto-overlay').classList.add('hidden'); return; }
      if (!$('#palette-overlay').classList.contains('hidden')) { hidePalette(); return; }
      if (state.findOpen) { closeFindBar(); return; }
      if (langPopupVisible) { const p = $('#lang-popup'); if (p) p.classList.remove('visible'); langPopupVisible=false; return; }
      if (state.zenMode) { toggleZenMode(); return; }
    }

    // Cmd+Tab / Cmd+Shift+Tab: cycle tabs
    if (mod && e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      const idx = state.tabs.findIndex(t => t.id === state.activeId);
      const next = state.tabs[(idx + 1) % state.tabs.length];
      if (next) activateTab(next.id);
      return;
    }
    if (mod && e.key === 'Tab' && e.shiftKey) {
      e.preventDefault();
      const idx = state.tabs.findIndex(t => t.id === state.activeId);
      const prev = state.tabs[(idx - 1 + state.tabs.length) % state.tabs.length];
      if (prev) activateTab(prev.id);
      return;
    }

    // Cmd+1-9: switch to tab by index
    if (mod && e.key >= '1' && e.key <= '9') {
      const idx = parseInt(e.key) - 1;
      if (state.tabs[idx]) { e.preventDefault(); activateTab(state.tabs[idx].id); }
      return;
    }

    // Cmd+Shift+P: palette
    if (mod && e.shiftKey && e.key === 'P') {
      e.preventDefault();
      showPalette();
      return;
    }
  });
}

// ── Initialization ────────────────────────────────────────────────────────────
async function init() {
  await loadSettings();

  // Apply theme — prefer saved theme data so custom themes survive restarts
  const themeKey = state.settings.theme;
  const theme = state._savedThemeData || THEMES[themeKey] || THEMES['dark-plus'];
  applyTheme(theme);

  // Show home page initially
  showHomePage();

  // Restore session
  const restored = await restoreSessionIfEnabled();

  if (!restored && state.tabs.length === 0) {
    // No session restored, stay on home page
  }

  setupMenuListeners();
  setupContextMenuHandler();
  setupDragDrop();
  setupKeyboardShortcuts();

  // Find bar events
  $('#find-input').addEventListener('input', performSearch);
  $('#find-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.shiftKey ? findPrev() : findNext(); }
  });
  $('#find-prev').addEventListener('click', findPrev);
  $('#find-next').addEventListener('click', findNext);
  $('#find-close').addEventListener('click', closeFindBar);
  $('#replace-one').addEventListener('click', replaceOne);
  $('#replace-all').addEventListener('click', replaceAll);
  $('#fc-case').addEventListener('click', () => { $('#fc-case').classList.toggle('active'); performSearch(); });
  $('#fc-word').addEventListener('click', () => { $('#fc-word').classList.toggle('active'); performSearch(); });
  $('#fc-regex').addEventListener('click', () => { $('#fc-regex').classList.toggle('active'); performSearch(); });
  $('#replace-input').addEventListener('keydown', e => { if (e.key === 'Enter') replaceOne(); });

  // Tab bar buttons
  $('#new-tab-btn').addEventListener('click', () => newFile());
  $('#settings-btn').addEventListener('click', () => showSettings());

  // Settings modal
  $('#settings-close').addEventListener('click', () => $('#settings-overlay').classList.add('hidden'));
  $('#settings-overlay').addEventListener('click', e => { if (e.target === $('#settings-overlay')) $('#settings-overlay').classList.add('hidden'); });
  $$('.snav').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.snav').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const s = btn.dataset.section;
      currentSection = s;
      renderSettingsSection(s);
    });
  });

  // About modal
  $('#about-close').addEventListener('click', () => $('#about-overlay').classList.add('hidden'));
  $('#about-overlay').addEventListener('click', e => { if (e.target === $('#about-overlay')) $('#about-overlay').classList.add('hidden'); });

  // Goto line
  $('#goto-close').addEventListener('click', () => $('#goto-overlay').classList.add('hidden'));
  $('#goto-overlay').addEventListener('click', e => { if(e.target===$('#goto-overlay')) $('#goto-overlay').classList.add('hidden'); });
  $('#goto-btn').addEventListener('click', gotoLine);
  $('#goto-input').addEventListener('keydown', e => { if(e.key==='Enter') gotoLine(); });

  // Palette
  $('#palette-overlay').addEventListener('click', e => { if(e.target===$('#palette-overlay')) hidePalette(); });
  $('#palette-input').addEventListener('input', e => filterPalette(e.target.value));
  $('#palette-input').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); paletteSelected=Math.min(paletteSelected+1,paletteFiltered.length-1); renderPalette(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); paletteSelected=Math.max(paletteSelected-1,0); renderPalette(); }
    if (e.key === 'Enter' && paletteFiltered[paletteSelected]) { hidePalette(); paletteFiltered[paletteSelected].action(); }
    if (e.key === 'Escape') hidePalette();
  });

  // Status bar clicks
  $('#st-cursor').addEventListener('click', () => showGotoLine());
  $('#st-lang').addEventListener('click', () => showLangPopup());

  document.addEventListener('click', e => {
    if (langPopupVisible && !e.target.closest('#lang-popup') && e.target.id !== 'st-lang') {
      const popup = $('#lang-popup');
      if (popup) popup.classList.remove('visible');
      langPopupVisible = false;
    }
  });
}

async function restoreSessionIfEnabled() {
  if (!state.settings.experimental.sessionRestore) return false;
  const session = await api.getSession();
  if (!session || !session.length) return false;
  let activeTab = null;
  let anyRestored = false;
  for (const item of session) {
    let tab;
    if (item.filePath) {
      const res = await api.readFile(item.filePath);
      if (res.success) {
        const lang = detectLang(item.filePath);
        tab = createTab({ title: item.title, filePath: item.filePath, content: res.content, language: lang });
        anyRestored = true;
      }
    } else if (item.content !== undefined) {
      tab = createTab({ title: item.title || 'Untitled', content: item.content });
      anyRestored = true;
    }
    if (tab && item.active) activeTab = tab;
  }
  if (anyRestored) {
    if (activeTab) activateTab(activeTab.id);
    else if (state.tabs.length) activateTab(state.tabs[0].id);
  }
  return anyRestored;
}

init();
