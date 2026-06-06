'use strict';

// ── Built-in Themes ────────────────────────────────────────────────────────────
const THEMES = {
  'dark-plus': {
    name:'Dark+',author:'Notium Code',type:'dark',
    editor:{bg:'#1e1e1e',fg:'#d4d4d4',cursor:'#d4d4d4',sel:'#264f78',lineHL:'#2a2d2e',gutter:'#1e1e1e',gutterFg:'#858585',keyword:'#569cd6',op:'#d4d4d4',variable:'#9cdcfe',variable2:'#9cdcfe',fn:'#dcdcaa',string:'#ce9178',string2:'#ce9178',number:'#b5cea8',comment:'#6a9955',meta:'#569cd6',tag:'#569cd6',attr:'#9cdcfe',builtin:'#4ec9b0',prop:'#9cdcfe',type:'#4ec9b0',bracket:'#d4d4d4',error:'#f44747',def:'#dcdcaa'},
    ui:{bg:'#1e1e1e',bg2:'#252526',bg3:'#2d2d2d',bg4:'#333333',tabBar:'#2d2d2d',tabActive:'#1e1e1e',tabHover:'#2a2d2e',tabText:'#969696',tabActiveText:'#ffffff',border:'#474747',statusBg:'#007acc',statusText:'#ffffff',findBg:'#252526',accent:'#007acc',btn:'#0e639c',btnHover:'#1177bb',btnText:'#ffffff',inputBg:'#3c3c3c',inputText:'#d4d4d4',inputBorder:'#5a5a5a',scroll:'#424242',text:'#d4d4d4',textMuted:'#969696',experimental:'#b5890a'}
  },
  'monokai': {
    name:'Monokai',author:'Notium Code',type:'dark',
    editor:{bg:'#272822',fg:'#f8f8f2',cursor:'#f8f8f0',sel:'#49483e',lineHL:'#3e3d32',gutter:'#272822',gutterFg:'#75715e',keyword:'#f92672',op:'#f92672',variable:'#f8f8f2',variable2:'#fd971f',fn:'#a6e22e',string:'#e6db74',string2:'#e6db74',number:'#ae81ff',comment:'#75715e',meta:'#f92672',tag:'#f92672',attr:'#a6e22e',builtin:'#66d9ef',prop:'#a6e22e',type:'#66d9ef',bracket:'#f8f8f2',error:'#f92672',def:'#a6e22e'},
    ui:{bg:'#272822',bg2:'#1e1f1c',bg3:'#31322c',bg4:'#3e3d32',tabBar:'#1e1f1c',tabActive:'#272822',tabHover:'#31322c',tabText:'#75715e',tabActiveText:'#f8f8f2',border:'#3e3d32',statusBg:'#75715e',statusText:'#f8f8f2',findBg:'#1e1f1c',accent:'#a6e22e',btn:'#a6e22e',btnHover:'#b8f038',btnText:'#272822',inputBg:'#31322c',inputText:'#f8f8f2',inputBorder:'#49483e',scroll:'#49483e',text:'#f8f8f2',textMuted:'#75715e',experimental:'#fd971f'}
  },
  'dracula': {
    name:'Dracula',author:'Notium Code',type:'dark',
    editor:{bg:'#282a36',fg:'#f8f8f2',cursor:'#f8f8f2',sel:'#44475a',lineHL:'#44475a',gutter:'#282a36',gutterFg:'#6272a4',keyword:'#ff79c6',op:'#ff79c6',variable:'#f8f8f2',variable2:'#8be9fd',fn:'#50fa7b',string:'#f1fa8c',string2:'#f1fa8c',number:'#bd93f9',comment:'#6272a4',meta:'#ff79c6',tag:'#ff79c6',attr:'#50fa7b',builtin:'#8be9fd',prop:'#66d9ef',type:'#8be9fd',bracket:'#f8f8f2',error:'#ff5555',def:'#50fa7b'},
    ui:{bg:'#282a36',bg2:'#21222c',bg3:'#343746',bg4:'#44475a',tabBar:'#21222c',tabActive:'#282a36',tabHover:'#343746',tabText:'#6272a4',tabActiveText:'#f8f8f2',border:'#44475a',statusBg:'#6272a4',statusText:'#f8f8f2',findBg:'#21222c',accent:'#bd93f9',btn:'#6272a4',btnHover:'#7283b5',btnText:'#f8f8f2',inputBg:'#343746',inputText:'#f8f8f2',inputBorder:'#44475a',scroll:'#44475a',text:'#f8f8f2',textMuted:'#6272a4',experimental:'#ffb86c'}
  },
  'nord': {
    name:'Nord',author:'Notium Code',type:'dark',
    editor:{bg:'#2e3440',fg:'#d8dee9',cursor:'#d8dee9',sel:'#434c5e',lineHL:'#3b4252',gutter:'#2e3440',gutterFg:'#4c566a',keyword:'#81a1c1',op:'#81a1c1',variable:'#d8dee9',variable2:'#88c0d0',fn:'#88c0d0',string:'#a3be8c',string2:'#a3be8c',number:'#b48ead',comment:'#4c566a',meta:'#81a1c1',tag:'#81a1c1',attr:'#8fbcbb',builtin:'#8fbcbb',prop:'#88c0d0',type:'#8fbcbb',bracket:'#eceff4',error:'#bf616a',def:'#88c0d0'},
    ui:{bg:'#2e3440',bg2:'#272c36',bg3:'#3b4252',bg4:'#434c5e',tabBar:'#272c36',tabActive:'#2e3440',tabHover:'#3b4252',tabText:'#616e88',tabActiveText:'#eceff4',border:'#434c5e',statusBg:'#4c566a',statusText:'#eceff4',findBg:'#272c36',accent:'#88c0d0',btn:'#4c566a',btnHover:'#5e6779',btnText:'#eceff4',inputBg:'#3b4252',inputText:'#d8dee9',inputBorder:'#434c5e',scroll:'#434c5e',text:'#d8dee9',textMuted:'#616e88',experimental:'#ebcb8b'}
  },
  'github-dark': {
    name:'GitHub Dark',author:'Notium Code',type:'dark',
    editor:{bg:'#0d1117',fg:'#e6edf3',cursor:'#e6edf3',sel:'#264f78',lineHL:'#161b22',gutter:'#0d1117',gutterFg:'#484f58',keyword:'#ff7b72',op:'#79c0ff',variable:'#e6edf3',variable2:'#79c0ff',fn:'#d2a8ff',string:'#a5d6ff',string2:'#a5d6ff',number:'#79c0ff',comment:'#8b949e',meta:'#ff7b72',tag:'#7ee787',attr:'#79c0ff',builtin:'#ffa657',prop:'#79c0ff',type:'#ffa657',bracket:'#e6edf3',error:'#f85149',def:'#d2a8ff'},
    ui:{bg:'#0d1117',bg2:'#161b22',bg3:'#21262d',bg4:'#30363d',tabBar:'#161b22',tabActive:'#0d1117',tabHover:'#21262d',tabText:'#8b949e',tabActiveText:'#e6edf3',border:'#30363d',statusBg:'#21262d',statusText:'#e6edf3',findBg:'#161b22',accent:'#388bfd',btn:'#238636',btnHover:'#2ea043',btnText:'#ffffff',inputBg:'#21262d',inputText:'#e6edf3',inputBorder:'#30363d',scroll:'#30363d',text:'#e6edf3',textMuted:'#8b949e',experimental:'#d29922'}
  },
  'solarized-dark': {
    name:'Solarized Dark',author:'Notium Code',type:'dark',
    editor:{bg:'#002b36',fg:'#839496',cursor:'#839496',sel:'#073642',lineHL:'#073642',gutter:'#002b36',gutterFg:'#586e75',keyword:'#859900',op:'#657b83',variable:'#839496',variable2:'#268bd2',fn:'#268bd2',string:'#2aa198',string2:'#2aa198',number:'#d33682',comment:'#586e75',meta:'#859900',tag:'#268bd2',attr:'#93a1a1',builtin:'#b58900',prop:'#268bd2',type:'#b58900',bracket:'#93a1a1',error:'#dc322f',def:'#268bd2'},
    ui:{bg:'#002b36',bg2:'#073642',bg3:'#0e4454',bg4:'#073642',tabBar:'#001f27',tabActive:'#002b36',tabHover:'#073642',tabText:'#586e75',tabActiveText:'#93a1a1',border:'#073642',statusBg:'#073642',statusText:'#93a1a1',findBg:'#073642',accent:'#268bd2',btn:'#268bd2',btnHover:'#4da3e8',btnText:'#fdf6e3',inputBg:'#073642',inputText:'#839496',inputBorder:'#0e4454',scroll:'#073642',text:'#839496',textMuted:'#586e75',experimental:'#b58900'}
  }
};

// ── Language map ──────────────────────────────────────────────────────────────
const LANG_MAP = {
  js:{mode:'javascript',label:'JavaScript'},jsx:{mode:'jsx',label:'JSX'},
  ts:{mode:{name:'javascript',typescript:true},label:'TypeScript'},
  tsx:{mode:{name:'javascript',typescript:true},label:'TSX'},
  py:{mode:'python',label:'Python'},pyw:{mode:'python',label:'Python'},
  html:{mode:'htmlmixed',label:'HTML'},htm:{mode:'htmlmixed',label:'HTML'},
  css:{mode:'css',label:'CSS'},scss:{mode:'css',label:'SCSS'},less:{mode:'css',label:'Less'},
  json:{mode:{name:'javascript',json:true},label:'JSON'},
  md:{mode:'markdown',label:'Markdown'},markdown:{mode:'markdown',label:'Markdown'},
  xml:{mode:'xml',label:'XML'},svg:{mode:'xml',label:'SVG'},
  sh:{mode:'shell',label:'Shell'},bash:{mode:'shell',label:'Bash'},zsh:{mode:'shell',label:'Shell'},
  sql:{mode:'sql',label:'SQL'},rb:{mode:'ruby',label:'Ruby'},go:{mode:'go',label:'Go'},
  rs:{mode:'rust',label:'Rust'},c:{mode:'clike',label:'C'},h:{mode:'clike',label:'C'},
  cpp:{mode:'clike',label:'C++'},cc:{mode:'clike',label:'C++'},
  cs:{mode:'clike',label:'C#'},java:{mode:'clike',label:'Java'},php:{mode:'php',label:'PHP'},
  yml:{mode:'yaml',label:'YAML'},yaml:{mode:'yaml',label:'YAML'},
  dockerfile:{mode:'dockerfile',label:'Dockerfile'},
  txt:{mode:'',label:'Plain Text'},log:{mode:'',label:'Log'},'':{mode:'',label:'Plain Text'}
};
const ALL_LANGUAGES = Object.values(LANG_MAP).reduce((a,v)=>a.find(x=>x.label===v.label)?a:[...a,v],[]).sort((a,b)=>a.label.localeCompare(b.label));

const FILE_ICONS = {
  js:'🟨',jsx:'⚛',ts:'🔷',tsx:'⚛',py:'🐍',html:'🌐',htm:'🌐',css:'🎨',scss:'🎨',
  less:'🎨',json:'{}',md:'📝',markdown:'📝',xml:'📋',svg:'🖼',sh:'💻',bash:'💻',
  zsh:'💻',sql:'🗄',rb:'💎',go:'🐹',rs:'🦀',c:'©',h:'©',cpp:'➕',cc:'➕',cs:'♯',
  java:'☕',php:'🐘',yml:'📐',yaml:'📐',dockerfile:'🐳',gitignore:'🚫',
  env:'🔑',lock:'🔒',log:'📋',txt:'📄',png:'🖼',jpg:'🖼',jpeg:'🖼',gif:'🖼',ico:'🖼',
  pdf:'📄',zip:'📦',tar:'📦',gz:'📦'
};

// ── Default Settings ───────────────────────────────────────────────────────────
const DEFAULT_SETTINGS = {
  theme:'dark-plus',
  fontSize:14,
  fontFamily:"'Fira Code','Cascadia Code',Menlo,Consolas,'Courier New',monospace",
  tabSize:2,insertSpaces:true,lineNumbers:true,wordWrap:false,lineHeight:1.6,
  matchBrackets:true,closeBrackets:true,highlightActiveLine:true,
  experimental:{
    vimMode:false,autoSave:false,autoSaveDelay:2000,
    codeFolding:true,trailingSpace:true,sessionRestore:true,
    liveWordCount:false,typewriterMode:false,
    gitGutter:true,showRulers:true,showInvisibles:false
  }
};

// ── State ─────────────────────────────────────────────────────────────────────
let state = {
  tabs:[],activeId:null,theme:null,settings:{},
  currentFolder:null,sidebarOpen:true,terminalOpen:false,
  expandedFolders:new Set(),
  findOpen:false,replaceOpen:false,zenMode:false,
  gitChanges:{},gitBranch:'',
  _ctxCM:null,_ctxTabId:null,_savedThemeData:null,
  findMarks:[],_sessionTimer:null
};

// ── DOM helpers ───────────────────────────────────────────────────────────────
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>[...c.querySelectorAll(s)];
const el = (tag,attrs={})=>{
  const e=document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>{
    if(k==='class') e.className=v;
    else if(k.startsWith('on')) e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v);
  });
  return e;
};
const txt = (t)=>document.createTextNode(t);

// ── Notifications ─────────────────────────────────────────────────────────────
function notify(msg,type='info',duration=3000){
  const n=el('div',{class:`notif ${type}`});n.textContent=msg;
  $('#notifications').appendChild(n);
  setTimeout(()=>{n.style.animation='notif-out .2s ease forwards';setTimeout(()=>n.remove(),200);},duration);
}

// ── Theme ─────────────────────────────────────────────────────────────────────
function themeToCSS(t){
  const e=t.editor,u=t.ui;
  return `:root{--bg:${u.bg};--bg2:${u.bg2};--bg3:${u.bg3};--bg4:${u.bg4};--tab-bar:${u.tabBar};--tab-active:${u.tabActive};--tab-hover:${u.tabHover};--tab-text:${u.tabText};--tab-active-text:${u.tabActiveText};--tab-border:${u.bg2};--border:${u.border};--text:${u.text};--text-muted:${u.textMuted};--accent:${u.accent};--status-bg:${u.statusBg};--status-text:${u.statusText};--find-bg:${u.findBg};--btn:${u.btn};--btn-hover:${u.btnHover};--btn-text:${u.btnText};--input-bg:${u.inputBg};--input-text:${u.inputText};--input-border:${u.inputBorder};--input-focus:${u.accent};--scrollbar:${u.scroll};--sidebar-bg:${u.bg2};--experimental:${u.experimental};--cm-bg:${e.bg}}
.cm-s-notium-theme.CodeMirror{background:${e.bg};color:${e.fg}}
.cm-s-notium-theme .CodeMirror-cursor{border-left:2px solid ${e.cursor}}
.cm-s-notium-theme .CodeMirror-selected{background:${e.sel}}
.cm-s-notium-theme .CodeMirror-gutters{background:${e.gutter};border-right:1px solid ${u.border}}
.cm-s-notium-theme .CodeMirror-linenumber{color:${e.gutterFg}}
.cm-s-notium-theme .CodeMirror-activeline-background{background:${e.lineHL}}
.cm-s-notium-theme .CodeMirror-matchingbracket{color:${e.bracket}!important;text-decoration:underline;font-weight:bold}
.cm-s-notium-theme .cm-keyword{color:${e.keyword}}.cm-s-notium-theme .cm-atom{color:${e.keyword}}
.cm-s-notium-theme .cm-number{color:${e.number}}.cm-s-notium-theme .cm-def{color:${e.def}}
.cm-s-notium-theme .cm-variable{color:${e.variable}}.cm-s-notium-theme .cm-variable-2{color:${e.variable2}}
.cm-s-notium-theme .cm-variable-3,.cm-s-notium-theme .cm-type{color:${e.type}}
.cm-s-notium-theme .cm-property{color:${e.prop}}.cm-s-notium-theme .cm-operator{color:${e.op}}
.cm-s-notium-theme .cm-comment{color:${e.comment};font-style:italic}
.cm-s-notium-theme .cm-string{color:${e.string}}.cm-s-notium-theme .cm-string-2{color:${e.string2}}
.cm-s-notium-theme .cm-meta{color:${e.meta}}.cm-s-notium-theme .cm-qualifier{color:${e.meta}}
.cm-s-notium-theme .cm-builtin{color:${e.builtin}}.cm-s-notium-theme .cm-bracket{color:${e.bracket}}
.cm-s-notium-theme .cm-tag{color:${e.tag}}.cm-s-notium-theme .cm-attribute{color:${e.attr}}
.cm-s-notium-theme .cm-link{color:${e.string};text-decoration:underline}
.cm-s-notium-theme .cm-error{color:${e.error}}`;
}
function applyTheme(theme){
  state.theme=theme;
  let s=document.getElementById('notium-theme-css');
  if(!s){s=document.createElement('style');s.id='notium-theme-css';document.head.appendChild(s);}
  s.textContent=themeToCSS(theme);
  state.tabs.forEach(t=>{if(t.cm)t.cm.setOption('theme','notium-theme');});
  renderHomeThemeSwatches();
}
function makeSwatchSVG(t){
  const e=t.editor;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 54" width="100%" height="100%"><rect width="80" height="54" fill="${e.bg}"/><rect width="12" height="54" fill="${e.gutter}"/><rect x="16" y="7" width="18" height="2.5" rx="1" fill="${e.keyword}"/><rect x="36" y="7" width="14" height="2.5" rx="1" fill="${e.variable}"/><rect x="16" y="14" width="30" height="2.5" rx="1" fill="${e.comment}" opacity=".9"/><rect x="16" y="21" width="10" height="2.5" rx="1" fill="${e.fn}"/><rect x="34" y="21" width="20" height="2.5" rx="1" fill="${e.string}"/><rect x="16" y="28" width="8" height="2.5" rx="1" fill="${e.keyword}"/><rect x="26" y="28" width="12" height="2.5" rx="1" fill="${e.number}"/><rect x="40" y="28" width="16" height="2.5" rx="1" fill="${e.type}"/><rect x="16" y="35" width="22" height="2.5" rx="1" fill="${e.fn}"/><rect x="40" y="35" width="8" height="2.5" rx="1" fill="${e.builtin}"/></svg>`;
}

// ── Settings ──────────────────────────────────────────────────────────────────
async function loadSettings(){
  const saved=await api.getSettings();
  state.settings=Object.assign({},DEFAULT_SETTINGS,saved||{});
  state.settings.experimental=Object.assign({},DEFAULT_SETTINGS.experimental,(saved&&saved.experimental)||{});
  if(saved&&saved._themeData) state._savedThemeData=saved._themeData;
}
async function persistSettings(){
  await api.saveSettings(Object.assign({},state.settings,{_themeData:state.theme}));
}
function applySettingsToEditor(cm){
  if(!cm)return;
  const s=state.settings,ex=s.experimental;
  cm.setOption('lineNumbers',s.lineNumbers);
  cm.setOption('tabSize',s.tabSize);cm.setOption('indentUnit',s.tabSize);
  cm.setOption('indentWithTabs',!s.insertSpaces);
  cm.setOption('lineWrapping',s.wordWrap);
  cm.setOption('matchBrackets',s.matchBrackets);
  cm.setOption('autoCloseBrackets',s.closeBrackets);
  cm.setOption('styleActiveLine',s.highlightActiveLine);
  cm.setOption('showTrailingSpace',ex.trailingSpace);
  cm.setOption('theme','notium-theme');
  cm.setOption('keyMap',ex.vimMode?'vim':'default');
  cm.setOption('rulers',ex.showRulers?[{column:80,color:'rgba(255,255,255,.06)'},{column:120,color:'rgba(255,255,255,.04)'}]:[]);
  const gutters=['CodeMirror-linenumbers'];
  if(ex.gitGutter) gutters.push('CodeMirror-git-gutter');
  if(ex.codeFolding) gutters.push('CodeMirror-foldgutter');
  cm.setOption('gutters',gutters);
  cm.setOption('foldGutter',ex.codeFolding);
  cm.getWrapperElement().style.fontSize=`${s.fontSize}px`;
  cm.getWrapperElement().style.fontFamily=s.fontFamily;
  cm.getWrapperElement().style.lineHeight=s.lineHeight;
  cm.refresh();
}
function applyAllEditorSettings(){state.tabs.forEach(t=>applySettingsToEditor(t.cm));renderHomeThemeSwatches();}

// ── Tabs ──────────────────────────────────────────────────────────────────────
let _tabCounter=1,_dragSrcId=null;
function createTab({title='Untitled',filePath=null,content='',language=null}={}){
  const id=`tab-${_tabCounter++}`;
  const lang=language||(filePath?detectLang(filePath):LANG_MAP['']);
  const tab={id,title:title||'Untitled',filePath,content,lang,modified:false,cm:null};
  state.tabs.push(tab);
  const pane=el('div',{class:'editor-pane',id:`pane-${id}`});
  $('#editor-area').appendChild(pane);
  renderTabBar();scheduleSave();
  return tab;
}
function activateTab(id){
  const tab=state.tabs.find(t=>t.id===id);if(!tab)return;
  state.activeId=id;
  $$('.editor-pane').forEach(p=>p.classList.remove('active'));
  const pane=$(`#pane-${id}`);if(pane)pane.classList.add('active');
  if(!tab.cm)initCM(tab);
  hideHomePage();renderTabBar();updateStatusBar();updateTitle();updateBreadcrumbs(tab.filePath);
  scheduleSave();
  if(tab.cm){setTimeout(()=>{tab.cm.refresh();tab.cm.focus();},10);}
  if(tab.filePath&&state.settings.experimental.gitGutter) updateGitGutter(tab);
}
function closeTab(id){
  const tab=state.tabs.find(t=>t.id===id);if(!tab)return;
  const doClose=async()=>{
    if(tab.modified){
      const r=await api.confirm({title:'Unsaved Changes',message:`"${tab.title}" has unsaved changes. Save before closing?`,buttons:['Save',"Don't Save",'Cancel']});
      if(r===0){const ok=await saveTab(tab);if(!ok)return;}
      else if(r===2)return;
    }
    const idx=state.tabs.findIndex(t=>t.id===id);
    $(`#pane-${id}`)?.remove();
    state.tabs.splice(idx,1);
    if(state.tabs.length===0){state.activeId=null;showHomePage();}
    else if(state.activeId===id){activateTab(state.tabs[Math.min(idx,state.tabs.length-1)].id);}
    renderTabBar();updateTitle();scheduleSave();
  };
  doClose();
}
function renderTabBar(){
  const c=$('#tabs');c.innerHTML='';
  state.tabs.forEach(tab=>{
    const ext=tab.filePath?tab.filePath.split('.').pop().toLowerCase():'';
    const icon=FILE_ICONS[ext]||'📄';
    const tabEl=el('div',{class:`tab${tab.id===state.activeId?' active':''}${tab.modified?' modified':''}`,title:tab.filePath||tab.title});
    tabEl.onclick=()=>activateTab(tab.id);
    const ic=el('span',{class:'tab-icon'});ic.textContent=icon;
    const nm=el('span',{class:'tab-name'});nm.textContent=tab.title;
    const cl=el('button',{class:'tab-close',title:'Close'});cl.textContent='✕';
    cl.onclick=e=>{e.stopPropagation();closeTab(tab.id);};
    tabEl.append(ic,nm,cl);

    // Drag-to-reorder
    tabEl.draggable=true;
    tabEl.addEventListener('dragstart',e=>{_dragSrcId=tab.id;e.dataTransfer.effectAllowed='move';setTimeout(()=>tabEl.classList.add('dragging'),0);});
    tabEl.addEventListener('dragend',()=>{_dragSrcId=null;$$('.tab').forEach(t=>t.classList.remove('dragging','drag-over'));});
    tabEl.addEventListener('dragover',e=>{e.preventDefault();if(_dragSrcId&&_dragSrcId!==tab.id){$$('.tab').forEach(t=>t.classList.remove('drag-over'));tabEl.classList.add('drag-over');}});
    tabEl.addEventListener('dragleave',()=>tabEl.classList.remove('drag-over'));
    tabEl.addEventListener('drop',e=>{
      e.preventDefault();
      if(_dragSrcId&&_dragSrcId!==tab.id){
        const fi=state.tabs.findIndex(t=>t.id===_dragSrcId);
        const ti=state.tabs.findIndex(t=>t.id===tab.id);
        const [m]=state.tabs.splice(fi,1);state.tabs.splice(ti,0,m);
        renderTabBar();scheduleSave();
      }
    });
    // Right-click context menu
    tabEl.addEventListener('contextmenu',e=>{
      e.preventDefault();e.stopPropagation();
      state._ctxTabId=tab.id;
      api.showContextMenu([
        {id:'tab-close',label:'Close Tab'},
        {id:'tab-close-others',label:'Close Other Tabs',enabled:state.tabs.length>1},
        {id:'tab-close-all',label:'Close All Tabs'},
        {type:'separator'},
        {id:'tab-copy-path',label:'Copy File Path',enabled:!!tab.filePath},
        {id:'tab-reveal',label:'Reveal in Finder',enabled:!!tab.filePath}
      ]);
    });
    c.appendChild(tabEl);
  });
}
function getActiveTab(){return state.tabs.find(t=>t.id===state.activeId);}
function getActiveCM(){const t=getActiveTab();return t?t.cm:null;}

// ── Language detection ────────────────────────────────────────────────────────
function detectLang(fp){
  if(!fp)return LANG_MAP[''];
  const ext=fp.split('.').pop().toLowerCase();
  return LANG_MAP[ext]||LANG_MAP[''];
}

// ── CodeMirror init ───────────────────────────────────────────────────────────
function initCM(tab){
  const pane=$(`#pane-${tab.id}`);if(!pane||tab.cm)return;
  const s=state.settings,ex=s.experimental;
  const gutters=['CodeMirror-linenumbers'];
  if(ex.gitGutter) gutters.push('CodeMirror-git-gutter');
  if(ex.codeFolding) gutters.push('CodeMirror-foldgutter');
  const cm=CodeMirror(pane,{
    value:tab.content,mode:tab.lang.mode||'',theme:'notium-theme',
    lineNumbers:s.lineNumbers,tabSize:s.tabSize,indentUnit:s.tabSize,indentWithTabs:!s.insertSpaces,
    lineWrapping:s.wordWrap,matchBrackets:s.matchBrackets,autoCloseBrackets:s.closeBrackets,
    styleActiveLine:s.highlightActiveLine,foldGutter:ex.codeFolding,gutters,
    showTrailingSpace:ex.trailingSpace,keyMap:ex.vimMode?'vim':'default',
    highlightSelectionMatches:{showToken:/\w/,annotateScrollbar:true,delay:100},
    rulers:ex.showRulers?[{column:80,color:'rgba(255,255,255,.06)'},{column:120,color:'rgba(255,255,255,.04)'}]:[],
    extraKeys:buildExtraKeys(),cursorScrollMargin:10,undoDepth:200,scrollbarStyle:'native'
  });
  cm.setSize('100%','100%');
  cm.getWrapperElement().style.fontSize=`${s.fontSize}px`;
  cm.getWrapperElement().style.fontFamily=s.fontFamily;
  cm.getWrapperElement().style.lineHeight=s.lineHeight;

  cm.on('change',()=>{
    tab.content=cm.getValue();
    if(!tab.modified){tab.modified=true;renderTabBar();}
    updateStatusBar();
    if(s.experimental.autoSave&&tab.filePath) scheduleAutoSave(tab);
  });
  cm.on('cursorActivity',()=>{
    updateStatusBar();
    if(s.experimental.typewriterMode) typewriterScroll(cm);
  });
  cm.on('drop',(_,e)=>{
    if(e.dataTransfer.files.length){e.preventDefault();[...e.dataTransfer.files].forEach(f=>openFilePath(f.path));}
  });
  // Editor right-click
  cm.getWrapperElement().addEventListener('contextmenu',e=>{
    e.preventDefault();state._ctxCM=cm;
    const hasSel=cm.somethingSelected();
    api.showContextMenu([
      {id:'cut',label:'Cut',enabled:hasSel,accelerator:'CmdOrCtrl+X'},
      {id:'copy',label:'Copy',enabled:hasSel,accelerator:'CmdOrCtrl+C'},
      {id:'paste',label:'Paste',accelerator:'CmdOrCtrl+V'},
      {id:'selall',label:'Select All',accelerator:'CmdOrCtrl+A'},
      {type:'separator'},
      {id:'find',label:'Find…',accelerator:'CmdOrCtrl+F'},
      {id:'replace',label:'Find & Replace…',accelerator:'CmdOrCtrl+H'},
      {type:'separator'},
      {id:'comment',label:'Toggle Comment',accelerator:'CmdOrCtrl+/'},
      {id:'dupline',label:'Duplicate Line',accelerator:'CmdOrCtrl+D'},
      {id:'format',label:'Indent Selection',enabled:hasSel}
    ]);
  });
  tab.cm=cm;
  applySettingsToEditor(cm);
  return cm;
}
function buildExtraKeys(){
  return {
    'Ctrl-/':cm=>cm.execCommand('toggleComment'),
    'Cmd-/':cm=>cm.execCommand('toggleComment'),
    'Ctrl-D':cm=>duplicateLine(cm),'Cmd-D':cm=>duplicateLine(cm),
    'Alt-Up':cm=>moveLineUp(cm),'Alt-Down':cm=>moveLineDown(cm),
    'Ctrl-L':()=>showGotoLine(),'Cmd-L':()=>showGotoLine(),
    'Tab':cm=>{
      if(cm.somethingSelected()){cm.indentSelection('add');}
      else{const s=state.settings;s.insertSpaces?cm.replaceSelection(' '.repeat(s.tabSize)):cm.execCommand('insertTab');}
    },
    'Shift-Tab':cm=>cm.indentSelection('subtract'),
    'Escape':()=>{if(state.findOpen)closeFindBar();}
  };
}
function duplicateLine(cm){const cur=cm.getCursor(),line=cm.getLine(cur.line);cm.replaceRange('\n'+line,{line:cur.line,ch:line.length});cm.setCursor({line:cur.line+1,ch:cur.ch});}
function moveLineUp(cm){const cur=cm.getCursor();if(cur.line===0)return;const l=cm.getLine(cur.line),p=cm.getLine(cur.line-1);cm.replaceRange(l+'\n'+p,{line:cur.line-1,ch:0},{line:cur.line,ch:cm.getLine(cur.line).length});cm.setCursor({line:cur.line-1,ch:cur.ch});}
function moveLineDown(cm){const cur=cm.getCursor();if(cur.line===cm.lastLine())return;const l=cm.getLine(cur.line),n=cm.getLine(cur.line+1);cm.replaceRange(n+'\n'+l,{line:cur.line,ch:0},{line:cur.line+1,ch:cm.getLine(cur.line+1).length});cm.setCursor({line:cur.line+1,ch:cur.ch});}
function typewriterScroll(cm){const cur=cm.cursorCoords(true,'local');cm.scrollTo(null,cur.top-(cm.getScrollInfo().clientHeight/2));}

// ── File operations ───────────────────────────────────────────────────────────
function newFile(){const tab=createTab();activateTab(tab.id);}
async function openFilePath(filePath){
  const existing=state.tabs.find(t=>t.filePath===filePath);
  if(existing){activateTab(existing.id);return;}
  const r=await api.readFile(filePath);
  if(!r.success){notify('Cannot open: '+r.error,'error');return;}
  const lang=detectLang(filePath);
  const title=filePath.split('/').pop().split('\\').pop();
  const tab=createTab({title,filePath,content:r.content,language:lang});
  activateTab(tab.id);
  refreshHomeRecent();
  if(state.settings.experimental.gitGutter) setTimeout(()=>updateGitGutter(tab),300);
}
async function saveTab(tab){
  if(!tab)return false;
  if(tab.filePath){
    const content=tab.cm?tab.cm.getValue():tab.content;
    const r=await api.saveFile({filePath:tab.filePath,content});
    if(r.success){
      tab.content=content;tab.modified=false;renderTabBar();
      notify(`Saved: ${tab.title}`,'success',1500);
      if(state.settings.experimental.gitGutter) updateGitGutter(tab);
      return true;
    }
    notify('Save failed: '+r.error,'error');return false;
  }
  return saveTabAs(tab);
}
async function saveTabAs(tab){
  if(!tab)return false;
  const r=await api.saveFileAs({defaultPath:tab.title});
  if(r.canceled||!r.filePath)return false;
  const content=tab.cm?tab.cm.getValue():tab.content;
  const sr=await api.saveFile({filePath:r.filePath,content});
  if(sr.success){
    tab.filePath=r.filePath;tab.title=r.filePath.split('/').pop().split('\\').pop();
    tab.lang=detectLang(r.filePath);tab.content=content;tab.modified=false;
    if(tab.cm)tab.cm.setOption('mode',tab.lang.mode||'');
    renderTabBar();updateStatusBar();updateTitle();updateBreadcrumbs(tab.filePath);
    notify(`Saved: ${tab.title}`,'success',1500);refreshHomeRecent();
    return true;
  }
  notify('Save failed: '+sr.error,'error');return false;
}
async function saveAllTabs(){
  const mod=state.tabs.filter(t=>t.modified);
  for(const t of mod)await saveTab(t);
  if(!mod.length)notify('All files saved','info',1500);
}
let _autoSaveTimers={};
function scheduleAutoSave(tab){
  clearTimeout(_autoSaveTimers[tab.id]);
  _autoSaveTimers[tab.id]=setTimeout(async()=>{
    if(tab.modified&&tab.filePath){
      const content=tab.cm?tab.cm.getValue():tab.content;
      const r=await api.saveFile({filePath:tab.filePath,content});
      if(r.success){tab.content=content;tab.modified=false;renderTabBar();}
    }
  },state.settings.experimental.autoSaveDelay);
}

// ── Git gutter ────────────────────────────────────────────────────────────────
async function updateGitGutter(tab){
  if(!tab||!tab.cm||!tab.filePath)return;
  const cwd=state.currentFolder||(tab.filePath?tab.filePath.substring(0,tab.filePath.lastIndexOf('/')):'');
  if(!cwd)return;
  const diff=await api.gitStatus(cwd);
  if(!diff)return;
  const changes=parseGitDiff(diff,tab.filePath,cwd);
  const cm=tab.cm;
  cm.clearGutter('CodeMirror-git-gutter');
  Object.entries(changes).forEach(([lineNum,type])=>{
    const marker=document.createElement('span');
    marker.className=`nc-git-${type}`;
    marker.style.height='100%';
    cm.setGutterMarker(parseInt(lineNum)-1,'CodeMirror-git-gutter',marker);
  });
}
function parseGitDiff(diffText,filePath,cwd){
  const changes={};
  const relPath=filePath.startsWith(cwd)?filePath.slice(cwd.length+1):filePath.split('/').pop();
  const lines=diffText.split('\n');
  let inFile=false,newLine=0;
  for(const line of lines){
    if(line.startsWith('diff --git')){inFile=line.includes(relPath)||line.includes(filePath);continue;}
    if(!inFile)continue;
    if(line.startsWith('@@')){
      const m=line.match(/@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);
      if(m){newLine=parseInt(m[1]);} continue;
    }
    if(line.startsWith('+++')&&line.startsWith('---'))continue;
    if(line.startsWith('+')&&!line.startsWith('+++')){changes[newLine]='add';newLine++;}
    else if(line.startsWith('-')&&!line.startsWith('---')){if(!changes[newLine])changes[newLine]='del';}
    else if(!line.startsWith('\\')){newLine++;}
  }
  return changes;
}
async function updateGitBranch(){
  const cwd=state.currentFolder;if(!cwd)return;
  const branch=await api.gitBranch(cwd);
  if(branch){
    state.gitBranch=branch;
    $('#st-branch').textContent=`⎇ ${branch}`;
    $('#st-branch').classList.remove('hidden');
    $('#st-sep-branch').classList.remove('hidden');
  }
}

// ── File tree ─────────────────────────────────────────────────────────────────
async function openFolder(folderPath){
  state.currentFolder=folderPath;
  state.expandedFolders.clear();
  state.expandedFolders.add(folderPath);
  document.documentElement.style.setProperty('--sidebar-w','240px');
  if(!state.sidebarOpen) toggleSidebar();
  $('#sidebar-title').textContent=folderPath.split('/').pop().toUpperCase();
  const tree=$('#file-tree');tree.innerHTML='';
  await renderTreeLevel(folderPath,tree,0);
  updateGitBranch();
  // Spawn terminal in folder
  if(state.terminalOpen){api.termKill();api.termSpawn(folderPath);}
}
async function renderTreeLevel(dirPath,container,depth){
  const entries=await api.readFolder(dirPath);
  for(const entry of entries){
    if(entry.name.startsWith('.')&&depth===0)continue; // hide dotfiles at root
    const row=el('div',{class:`tree-item${entry.isDir?' tree-dir':' tree-file'}`,style:`padding-left:${8+depth*14}px`});
    const chev=el('span',{class:'ti-chevron'});chev.textContent=entry.isDir?'▶':'';
    const icon=el('span',{class:'ti-icon'});
    if(entry.isDir) icon.textContent='📁';
    else{const ext=entry.name.split('.').pop().toLowerCase();icon.textContent=FILE_ICONS[ext]||'📄';}
    const name=el('span',{class:'ti-name'});name.textContent=entry.name;
    row.append(chev,icon,name);

    if(entry.isDir){
      const children=el('div',{class:'tree-children'});
      row.addEventListener('click',async()=>{
        const isOpen=state.expandedFolders.has(entry.path);
        if(isOpen){
          state.expandedFolders.delete(entry.path);
          row.classList.remove('open');children.style.display='none';
        } else {
          state.expandedFolders.add(entry.path);
          row.classList.add('open');children.style.display='block';
          if(!children.hasChildNodes()){await renderTreeLevel(entry.path,children,depth+1);}
        }
      });
      container.appendChild(row);container.appendChild(children);
    } else {
      row.addEventListener('click',()=>{
        $$('.tree-item').forEach(i=>i.classList.remove('selected'));
        row.classList.add('selected');
        openFilePath(entry.path);
      });
      row.addEventListener('contextmenu',e=>{
        e.preventDefault();
        api.showContextMenu([
          {id:'tree-open',label:'Open'},
          {type:'separator'},
          {id:'tree-copy-path',label:'Copy Path'},
          {id:'tree-reveal',label:'Reveal in Finder'}
        ]);
        state._ctxTreePath=entry.path;
      });
      container.appendChild(row);
    }
  }
}

// ── Sidebar toggle ────────────────────────────────────────────────────────────
function toggleSidebar(){
  state.sidebarOpen=!state.sidebarOpen;
  $('#sidebar').classList.toggle('hidden',!state.sidebarOpen);
  $('#sidebar-btn').classList.toggle('active',state.sidebarOpen);
  setTimeout(()=>getActiveCM()?.refresh(),200);
}

// ── Sidebar resize ────────────────────────────────────────────────────────────
function setupSidebarResize(){
  const handle=$('#sidebar-resize');
  let dragging=false,startX=0,startW=0;
  handle.addEventListener('mousedown',e=>{
    dragging=true;startX=e.clientX;startW=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sidebar-w'))||240;
    handle.classList.add('dragging');e.preventDefault();
  });
  document.addEventListener('mousemove',e=>{
    if(!dragging)return;
    const w=Math.max(140,Math.min(500,startW+(e.clientX-startX)));
    document.documentElement.style.setProperty('--sidebar-w',w+'px');
  });
  document.addEventListener('mouseup',()=>{
    if(dragging){dragging=false;handle.classList.remove('dragging');getActiveCM()?.refresh();}
  });
}

// ── Terminal ──────────────────────────────────────────────────────────────────
function toggleTerminal(){
  state.terminalOpen=!state.terminalOpen;
  $('#terminal-panel').classList.toggle('hidden',!state.terminalOpen);
  $('#terminal-btn').classList.toggle('active',state.terminalOpen);
  if(state.terminalOpen&&!state._termReady) initTerminal();
  setTimeout(()=>getActiveCM()?.refresh(),50);
}
function initTerminal(){
  state._termReady=true;
  const cwd=state.currentFolder||undefined;
  api.termSpawn(cwd);
  api.onTermData(data=>{appendTerminal(data,'out');});
  api.onTermClosed(()=>{appendTerminal('\r\n[Process completed]\r\n','err');state._termReady=false;});
  const input=$('#terminal-input');
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter'){
      const cmd=input.value;
      appendTerminal('$ '+cmd+'\n','cmd');
      api.termInput(cmd+'\n');
      input.value='';
      e.preventDefault();
    }
    if(e.key==='c'&&e.ctrlKey){api.termInput('\x03');}
    if(e.key==='l'&&e.ctrlKey){$('#terminal-output').innerHTML='';e.preventDefault();}
  });
}
function appendTerminal(text,type){
  const out=$('#terminal-output');
  const span=document.createElement('span');
  span.className=`term-line-${type}`;
  span.textContent=text;
  out.appendChild(span);
  out.scrollTop=out.scrollHeight;
}

// ── Terminal resize ───────────────────────────────────────────────────────────
function setupTerminalResize(){
  const handle=$('#terminal-resize-handle');
  let dragging=false,startY=0,startH=0;
  handle.addEventListener('mousedown',e=>{
    dragging=true;startY=e.clientY;startH=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--terminal-h'))||220;
    handle.classList.add('dragging');e.preventDefault();
  });
  document.addEventListener('mousemove',e=>{
    if(!dragging)return;
    const h=Math.max(80,Math.min(600,startH-(e.clientY-startY)));
    document.documentElement.style.setProperty('--terminal-h',h+'px');
  });
  document.addEventListener('mouseup',()=>{
    if(dragging){dragging=false;handle.classList.remove('dragging');}
  });
}

// ── Breadcrumbs ───────────────────────────────────────────────────────────────
function updateBreadcrumbs(filePath){
  const bar=$('#breadcrumb-bar');bar.innerHTML='';
  if(!filePath){const s=el('span',{class:'bc-empty'});s.textContent='No file open';bar.appendChild(s);return;}
  const parts=filePath.split('/').filter(Boolean);
  parts.forEach((part,i)=>{
    const item=el('span',{class:`bc-item${i===parts.length-1?' bc-file':''}`});
    item.textContent=part;
    item.title=filePath;
    bar.appendChild(item);
    if(i<parts.length-1){const sep=el('span',{class:'bc-sep'});sep.textContent='/';bar.appendChild(sep);}
  });
}

// ── Home page ─────────────────────────────────────────────────────────────────
function showHomePage(){$('#home-page').classList.remove('hidden');}
function hideHomePage(){$('#home-page').classList.add('hidden');}
async function refreshHomeRecent(){
  const files=await api.getRecentFiles();
  const list=$('#home-recent');list.innerHTML='';
  if(!files.length){list.innerHTML='<li class="home-recent-empty">No recent files</li>';return;}
  files.slice(0,6).forEach(fp=>{
    const name=fp.split('/').pop();const dir=fp.slice(0,fp.length-name.length-1);
    const li=el('li',{class:'home-recent-item'});li.onclick=()=>openFilePath(fp);
    const nm=el('span',{class:'home-recent-name'});nm.textContent=name;
    const dr=el('span',{class:'home-recent-path'});dr.textContent=dir;
    li.append(nm,dr);list.appendChild(li);
  });
}
function renderHomeThemeSwatches(){
  const c=$('#home-theme-swatches');if(!c)return;c.innerHTML='';
  Object.entries(THEMES).forEach(([key,theme])=>{
    const sw=el('div',{class:`theme-swatch${key===state.settings.theme?' active':''}`});
    sw.onclick=()=>selectTheme(key);
    const pv=el('div',{class:'theme-swatch-preview'});pv.innerHTML=makeSwatchSVG(theme);
    const nm=el('span',{class:'theme-swatch-name'});nm.textContent=theme.name;
    sw.append(pv,nm);c.appendChild(sw);
  });
}

// ── Find & Replace ────────────────────────────────────────────────────────────
let _findMarks=[];
function openFindBar(withReplace=false){
  state.findOpen=true;$('#find-bar').classList.remove('hidden');
  $('#replace-group').style.display=withReplace?'flex':'none';
  const inp=$('#find-input'),cm=getActiveCM();
  if(cm&&cm.somethingSelected())inp.value=cm.getSelection();
  inp.focus();inp.select();performSearch();
}
function closeFindBar(){
  state.findOpen=false;$('#find-bar').classList.add('hidden');
  _findMarks.forEach(m=>m.clear());_findMarks=[];
  $('#find-count').textContent='';$('#find-input').classList.remove('error');
  getActiveCM()?.focus();
}
function buildQuery(){
  const raw=$('#find-input').value;if(!raw)return null;
  const ci=$('#fc-case').classList.contains('active');
  const re=$('#fc-regex').classList.contains('active');
  const wb=$('#fc-word').classList.contains('active');
  try{
    if(re)return new RegExp(raw,ci?'':'i');
    let esc=raw.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    if(wb)esc=`\\b${esc}\\b`;
    return new RegExp(esc,ci?'':'i');
  }catch{return null;}
}
function performSearch(){
  _findMarks.forEach(m=>m.clear());_findMarks=[];
  const cm=getActiveCM();if(!cm)return;
  const q=buildQuery(),raw=$('#find-input').value;
  if(!raw)return;
  if(!q){$('#find-input').classList.add('error');$('#find-count').textContent='Invalid regex';$('#find-count').classList.add('no-match');return;}
  $('#find-input').classList.remove('error');$('#find-count').classList.remove('no-match');
  const content=cm.getValue();let match,count=0;
  const re=new RegExp(q.source,q.flags.replace('g','')+'g');
  while((match=re.exec(content))!==null){
    const from=cm.posFromIndex(match.index),to=cm.posFromIndex(match.index+match[0].length);
    _findMarks.push(cm.markText(from,to,{className:'cm-searching'}));
    count++;if(count>2000)break;
  }
  $('#find-count').textContent=count?`${count} match${count===1?'':'es'}`:'No results';
  if(!count)$('#find-count').classList.add('no-match');
  else findNext(true);
}
function findNext(fromStart=false){
  const cm=getActiveCM();if(!cm)return;const q=buildQuery();if(!q)return;
  const start=fromStart?{line:0,ch:0}:cm.getCursor('to');
  const cur=cm.getSearchCursor(q,start);
  if(cur.findNext()){cm.setSelection(cur.from(),cur.to());cm.scrollIntoView({from:cur.from(),to:cur.to()},50);}
  else{const c2=cm.getSearchCursor(q,{line:0,ch:0});if(c2.findNext()){cm.setSelection(c2.from(),c2.to());cm.scrollIntoView({from:c2.from(),to:c2.to()},50);}}
}
function findPrev(){
  const cm=getActiveCM();if(!cm)return;const q=buildQuery();if(!q)return;
  const cur=cm.getSearchCursor(q,cm.getCursor('from'));
  if(cur.findPrevious()){cm.setSelection(cur.from(),cur.to());cm.scrollIntoView({from:cur.from(),to:cur.to()},50);}
}
function replaceOne(){
  const cm=getActiveCM();if(!cm)return;const q=buildQuery(),rep=$('#replace-input').value;if(!q)return;
  if(cm.somethingSelected()&&q.test(cm.getSelection()))cm.replaceSelection(rep);
  findNext();
}
function replaceAll(){
  const cm=getActiveCM();if(!cm)return;const q=buildQuery(),rep=$('#replace-input').value;if(!q)return;
  const cur=cm.getSearchCursor(q,{line:0,ch:0});let n=0;
  cm.operation(()=>{while(cur.findNext()){cur.replace(rep);n++;}});
  _findMarks.forEach(m=>m.clear());_findMarks=[];
  notify(`Replaced ${n} occurrence${n===1?'':'s'}`,n>0?'success':'info');
}

// ── Zoom ──────────────────────────────────────────────────────────────────────
function zoomIn(){state.settings.fontSize=Math.min(state.settings.fontSize+1,36);applyAllEditorSettings();}
function zoomOut(){state.settings.fontSize=Math.max(state.settings.fontSize-1,8);applyAllEditorSettings();}
function zoomReset(){state.settings.fontSize=DEFAULT_SETTINGS.fontSize;applyAllEditorSettings();}

// ── Status bar ────────────────────────────────────────────────────────────────
function updateStatusBar(){
  const tab=getActiveTab(),cm=tab?tab.cm:null;
  if(!cm){$('#st-cursor').textContent='Ln 1, Col 1';$('#st-lang').textContent='Plain Text';$('#st-lines').textContent='0 lines';return;}
  const cur=cm.getCursor();$('#st-cursor').textContent=`Ln ${cur.line+1}, Col ${cur.ch+1}`;
  const sel=cm.getSelection();
  if(sel.length>0){$('#st-sel').textContent=`${sel.length} sel`;$('#st-sel').classList.remove('hidden');$('#st-sep-sel').classList.remove('hidden');}
  else{$('#st-sel').classList.add('hidden');$('#st-sep-sel').classList.add('hidden');}
  $('#st-lang').textContent=tab.lang.label||'Plain Text';
  $('#st-indent').textContent=state.settings.insertSpaces?`Spaces: ${state.settings.tabSize}`:`Tab Size: ${state.settings.tabSize}`;
  const lc=cm.lineCount();$('#st-lines').textContent=`${lc} ${lc===1?'line':'lines'}`;
  const eol=cm.getValue().includes('\r\n')?'CRLF':(cm.getValue().includes('\r')?'CR':'LF');$('#st-eol').textContent=eol;
  if(state.settings.experimental.liveWordCount){
    const wc=cm.getValue().trim()?cm.getValue().trim().split(/\s+/).length:0;
    $('#st-words').textContent=`${wc} words`;$('#st-words').classList.remove('hidden');$('#st-sep-words').classList.remove('hidden');
  }else{$('#st-words').classList.add('hidden');$('#st-sep-words').classList.add('hidden');}
}
function updateTitle(){
  const tab=getActiveTab();
  api.setTitle(tab?`${tab.modified?'● ':''}${tab.title} — Notium Code`:'Notium Code');
}

// ── Zen mode ──────────────────────────────────────────────────────────────────
function toggleZenMode(){
  state.zenMode=!state.zenMode;document.body.classList.toggle('zen-mode',state.zenMode);
  if(state.zenMode)notify('Zen Mode — press Esc or ⌘⇧Z to exit','info',4000);
  setTimeout(()=>getActiveCM()?.refresh(),50);
}
window.toggleZenMode=toggleZenMode;

// ── Go to line ────────────────────────────────────────────────────────────────
function showGotoLine(){$('#goto-overlay').classList.remove('hidden');const i=$('#goto-input');i.value='';i.focus();}
function doGotoLine(){
  const n=parseInt($('#goto-input').value,10);if(isNaN(n))return;
  const cm=getActiveCM();if(!cm)return;
  const line=Math.max(0,Math.min(n-1,cm.lastLine()));
  cm.setCursor({line,ch:0});cm.scrollIntoView({line,ch:0},100);cm.focus();
  $('#goto-overlay').classList.add('hidden');
}

// ── Command palette ───────────────────────────────────────────────────────────
const COMMANDS=[
  {label:'New File',kbd:'⌘N',action:()=>newFile()},
  {label:'Open File…',kbd:'⌘O',action:()=>window._openFileMenu()},
  {label:'Open Folder…',kbd:'⌘⇧O',action:()=>window._openFolder()},
  {label:'Save',kbd:'⌘S',action:()=>saveTab(getActiveTab())},
  {label:'Save As…',kbd:'⌘⇧S',action:()=>saveTabAs(getActiveTab())},
  {label:'Save All',kbd:'⌘⌥S',action:()=>saveAllTabs()},
  {label:'Close Tab',kbd:'⌘W',action:()=>{const t=getActiveTab();if(t)closeTab(t.id);}},
  {label:'Find',kbd:'⌘F',action:()=>openFindBar(false)},
  {label:'Find & Replace',kbd:'⌘H',action:()=>openFindBar(true)},
  {label:'Go to Line…',kbd:'⌘L',action:()=>showGotoLine()},
  {label:'Toggle Sidebar',kbd:'⌘B',action:()=>toggleSidebar()},
  {label:'Toggle Terminal',kbd:'Ctrl+`',action:()=>toggleTerminal()},
  {label:'Toggle Zen Mode',kbd:'⌘⇧Z',action:()=>toggleZenMode()},
  {label:'Zoom In',kbd:'⌘+',action:()=>zoomIn()},
  {label:'Zoom Out',kbd:'⌘-',action:()=>zoomOut()},
  {label:'Settings',kbd:'⌘,',action:()=>showSettings()},
  {label:'Toggle Word Wrap',kbd:'⌥Z',action:()=>{state.settings.wordWrap=!state.settings.wordWrap;applyAllEditorSettings();persistSettings();}},
  {label:'Toggle Vim Mode',action:()=>{state.settings.experimental.vimMode=!state.settings.experimental.vimMode;applyAllEditorSettings();persistSettings();}},
  {label:'Load Theme File…',action:()=>window._loadThemeFile()},
  {label:'About Notium Code',action:()=>$('#about-overlay').classList.remove('hidden')}
];
let _palFiltered=[],_palSel=0;
function showPalette(){$('#palette-overlay').classList.remove('hidden');$('#palette-input').value='';filterPalette('');$('#palette-input').focus();}
function hidePalette(){$('#palette-overlay').classList.add('hidden');}
function filterPalette(q){_palFiltered=COMMANDS.filter(c=>c.label.toLowerCase().includes(q.toLowerCase()));_palSel=0;renderPalette();}
function renderPalette(){
  const list=$('#palette-list');list.innerHTML='';
  _palFiltered.forEach((cmd,i)=>{
    const item=el('li',{class:`palette-item${i===_palSel?' selected':''}`});item.onclick=()=>{hidePalette();cmd.action();};
    const lb=el('span',{class:'palette-item-label'});lb.textContent=cmd.label;
    const kb=el('span',{class:'palette-item-kbd'});kb.textContent=cmd.kbd||'';
    item.append(lb,kb);list.appendChild(item);
  });
}

// ── Theme selection ───────────────────────────────────────────────────────────
function selectTheme(key){
  const theme=THEMES[key];if(!theme)return;
  state.settings.theme=key;applyTheme(theme);persistSettings();renderHomeThemeSwatches();
}

// ── Settings modal ────────────────────────────────────────────────────────────
let _currentSection='general';
function showSettings(section='general'){
  _currentSection=section;$('#settings-overlay').classList.remove('hidden');
  $$('.snav').forEach(b=>b.classList.toggle('active',b.dataset.section===section));
  renderSettingsSection(section);
}
async function renderSettingsSection(section){
  const content=$('#settings-content'),s=state.settings,ex=s.experimental;
  const toggle=(val,onChange)=>{
    const lbl=el('label',{class:'toggle'});
    const inp=el('input');inp.type='checkbox';inp.checked=val;inp.onchange=()=>onChange(inp.checked);
    inp.style.cssText='position:absolute;opacity:0;width:0;height:0;pointer-events:none';
    const trk=el('span',{class:'toggle-track'});lbl.append(inp,trk);
    return el('div',{class:'setting-control'}).appendChild(lbl)||lbl.parentElement||(()=>{const d=el('div',{class:'setting-control'});d.appendChild(lbl);return d;})();
  };
  const numInput=(val,min,max,step,onChange)=>{
    const inp=el('input');inp.type='number';inp.value=val;inp.min=min;inp.max=max;inp.step=step;
    inp.onchange=()=>onChange(parseFloat(inp.value));
    const d=el('div',{class:'setting-control'});d.appendChild(inp);return d;
  };
  const row=(label,desc,ctrl)=>{
    const r=el('div',{class:'setting-row'});
    const info=el('div',{class:'setting-info'});
    const lb=el('div',{class:'setting-label'});lb.textContent=label;info.appendChild(lb);
    if(desc){const ds=el('div',{class:'setting-desc'});ds.textContent=desc;info.appendChild(ds);}
    r.append(info,ctrl);return r;
  };
  const group=(title,...rows)=>{
    const g=el('div',{class:'settings-group'});
    const t=el('div',{class:'settings-group-title'});t.textContent=title;g.appendChild(t);
    rows.forEach(r=>g.appendChild(r));return g;
  };
  const mkToggle=(val,onChange)=>{
    const lbl=el('label',{class:'toggle'});
    const inp=el('input');inp.type='checkbox';inp.checked=val;inp.onchange=()=>onChange(inp.checked);
    inp.style.cssText='position:absolute;opacity:0;width:0;height:0;pointer-events:none';
    const trk=el('span',{class:'toggle-track'});lbl.append(inp,trk);
    const d=el('div',{class:'setting-control'});d.appendChild(lbl);return d;
  };
  const save=()=>persistSettings();
  content.innerHTML='';
  if(section==='general'){
    content.appendChild(group('Font',
      row('Font Family','Editor font family',(()=>{const inp=el('input');inp.type='text';inp.value=s.fontFamily;inp.onchange=()=>{s.fontFamily=inp.value;applyAllEditorSettings();save();};const d=el('div',{class:'setting-control wide'});d.appendChild(inp);return d;})()),
      row('Font Size','Pixels',numInput(s.fontSize,8,36,1,v=>{s.fontSize=v;applyAllEditorSettings();save();})),
      row('Line Height','Multiplier',numInput(s.lineHeight,1,3,0.1,v=>{s.lineHeight=v;applyAllEditorSettings();save();}))
    ));
    content.appendChild(group('Indentation',
      row('Tab Size','',numInput(s.tabSize,1,8,1,v=>{s.tabSize=v;applyAllEditorSettings();save();})),
      row('Insert Spaces','Use spaces instead of tabs',mkToggle(s.insertSpaces,v=>{s.insertSpaces=v;applyAllEditorSettings();save();}))
    ));
    content.appendChild(group('Behaviour',
      row('Word Wrap','Wrap long lines',mkToggle(s.wordWrap,v=>{s.wordWrap=v;applyAllEditorSettings();save();}))
    ));
  } else if(section==='appearance'){
    content.appendChild(group('Display',
      row('Line Numbers','',mkToggle(s.lineNumbers,v=>{s.lineNumbers=v;applyAllEditorSettings();save();})),
      row('Highlight Active Line','',mkToggle(s.highlightActiveLine,v=>{s.highlightActiveLine=v;applyAllEditorSettings();save();}))
    ));
  } else if(section==='editor'){
    content.appendChild(group('Brackets',
      row('Match Brackets','',mkToggle(s.matchBrackets,v=>{s.matchBrackets=v;applyAllEditorSettings();save();})),
      row('Auto Close Brackets','',mkToggle(s.closeBrackets,v=>{s.closeBrackets=v;applyAllEditorSettings();save();}))
    ));
  } else if(section==='themes'){
    const grid=el('div',{class:'theme-grid'});
    Object.entries(THEMES).forEach(([key,theme])=>{
      const sw=el('div',{class:`settings-theme-swatch${key===s.theme?' active':''}`});sw.onclick=()=>{selectTheme(key);$$('.settings-theme-swatch').forEach(x=>x.classList.remove('active'));sw.classList.add('active');};
      const pv=el('div',{class:'swatch-preview'});pv.innerHTML=makeSwatchSVG(theme);
      const nm=el('div',{class:'swatch-name'});nm.textContent=theme.name;
      sw.append(pv,nm);grid.appendChild(sw);
    });
    const g=el('div',{class:'settings-group'});
    const gt=el('div',{class:'settings-group-title'});gt.textContent='Built-in Themes';g.append(gt,grid);
    const acts=el('div',{class:'theme-actions'});
    const lb=el('button',{class:'theme-btn'});lb.textContent='📂 Load Theme File…';lb.onclick=async()=>{await window._loadThemeFile();showSettings('themes');};
    acts.appendChild(lb);g.appendChild(acts);content.appendChild(g);
  } else if(section==='experimental'){
    const badge=el('span',{class:'experimental-badge'});badge.textContent='EXPERIMENTAL';
    const note=el('p',{class:'setting-desc'});note.style.cssText='margin-bottom:16px;color:var(--experimental)';note.textContent='These features are experimental and may change. ';note.appendChild(badge);content.appendChild(note);
    content.appendChild(group('Code',
      row('Git Gutter','Show changed lines in gutter',mkToggle(ex.gitGutter,v=>{ex.gitGutter=v;applyAllEditorSettings();save();})),
      row('Column Rulers','Show rulers at 80 and 120 chars',mkToggle(ex.showRulers,v=>{ex.showRulers=v;applyAllEditorSettings();save();})),
      row('Code Folding','Show fold gutters',mkToggle(ex.codeFolding,v=>{ex.codeFolding=v;applyAllEditorSettings();save();}))
    ));
    content.appendChild(group('Keybindings',
      row('Vim Mode','Enable Vim key bindings',mkToggle(ex.vimMode,v=>{ex.vimMode=v;applyAllEditorSettings();save();}))
    ));
    content.appendChild(group('Saving',
      row('Auto Save','Auto-save after delay',mkToggle(ex.autoSave,v=>{ex.autoSave=v;save();})),
      row('Auto Save Delay (ms)','',numInput(ex.autoSaveDelay,500,10000,500,v=>{ex.autoSaveDelay=v;save();}))
    ));
    content.appendChild(group('Display',
      row('Show Invisibles','Highlight whitespace',mkToggle(ex.showInvisibles,v=>{ex.showInvisibles=v;save();})),
      row('Trailing Whitespace','Highlight trailing spaces',mkToggle(ex.trailingSpace,v=>{ex.trailingSpace=v;applyAllEditorSettings();save();})),
      row('Live Word Count','Show in status bar',mkToggle(ex.liveWordCount,v=>{ex.liveWordCount=v;updateStatusBar();save();})),
      row('Typewriter Mode','Keep cursor centred vertically',mkToggle(ex.typewriterMode,v=>{ex.typewriterMode=v;save();}))
    ));
    content.appendChild(group('Session',
      row('Session Restore','Restore tabs on relaunch',mkToggle(ex.sessionRestore,v=>{ex.sessionRestore=v;save();}))
    ));
  }
}

// ── Session ───────────────────────────────────────────────────────────────────
let _sessionSaveTimer=null;
function scheduleSave(){clearTimeout(_sessionSaveTimer);_sessionSaveTimer=setTimeout(saveSession,800);}
async function saveSession(){
  if(!state.settings.experimental.sessionRestore)return;
  await api.saveSession({
    tabs:state.tabs.map(t=>({title:t.title,filePath:t.filePath,content:t.filePath?undefined:(t.cm?t.cm.getValue():t.content),lang:t.lang.label,active:t.id===state.activeId})),
    folder:state.currentFolder,sidebarOpen:state.sidebarOpen,terminalOpen:state.terminalOpen
  });
}
async function restoreSession(){
  if(!state.settings.experimental.sessionRestore)return false;
  const sess=await api.getSession();if(!sess)return false;
  if(sess.folder){await openFolder(sess.folder);}
  if(sess.sidebarOpen===false)toggleSidebar();
  let active=null,any=false;
  for(const item of (sess.tabs||[])){
    let tab;
    if(item.filePath){const r=await api.readFile(item.filePath);if(r.success){tab=createTab({title:item.title,filePath:item.filePath,content:r.content,language:detectLang(item.filePath)});any=true;}}
    else if(item.content!==undefined){tab=createTab({title:item.title||'Untitled',content:item.content});any=true;}
    if(tab&&item.active)active=tab;
  }
  if(any){activateTab((active||state.tabs[0]).id);}
  return any;
}

// ── Language popup ────────────────────────────────────────────────────────────
let _langPopupVisible=false;
function showLangPopup(){
  const popup=$('#lang-popup');popup.innerHTML='';
  const tab=getActiveTab(),current=tab?tab.lang.label:'';
  ALL_LANGUAGES.forEach(lang=>{
    const item=el('div',{class:`lang-item${lang.label===current?' active':''}`});
    item.textContent=lang.label;item.onclick=()=>{
      const t=getActiveTab();if(t&&t.cm){t.lang=lang;t.cm.setOption('mode',lang.mode||'');updateStatusBar();}
      popup.classList.remove('visible');_langPopupVisible=false;
    };popup.appendChild(item);
  });
  popup.classList.add('visible');_langPopupVisible=true;
}

// ── Context menu handler ──────────────────────────────────────────────────────
function setupContextMenuHandler(){
  api.onContextMenuClick(id=>{
    const cm=state._ctxCM;
    if(id==='cut'&&cm){document.execCommand('cut');return;}
    if(id==='copy'&&cm){document.execCommand('copy');return;}
    if(id==='paste'&&cm){document.execCommand('paste');return;}
    if(id==='selall'&&cm){cm.execCommand('selectAll');return;}
    if(id==='find'){openFindBar(false);return;}
    if(id==='replace'){openFindBar(true);return;}
    if(id==='comment'&&cm){cm.execCommand('toggleComment');return;}
    if(id==='dupline'&&cm){duplicateLine(cm);return;}
    if(id==='format'&&cm){cm.indentSelection('smart');return;}
    const tabId=state._ctxTabId;
    if(id==='tab-close'&&tabId){closeTab(tabId);return;}
    if(id==='tab-close-others'&&tabId){state.tabs.filter(t=>t.id!==tabId).forEach(t=>{const i=state.tabs.findIndex(x=>x.id===t.id);if(i>-1){$(`#pane-${t.id}`)?.remove();state.tabs.splice(i,1);}});renderTabBar();scheduleSave();return;}
    if(id==='tab-close-all'){[...state.tabs].forEach(t=>closeTab(t.id));return;}
    if(id==='tab-copy-path'&&tabId){const t=state.tabs.find(t=>t.id===tabId);if(t?.filePath){api.writeClipboard(t.filePath);notify('Path copied','success',1500);}return;}
    if(id==='tab-reveal'&&tabId){const t=state.tabs.find(t=>t.id===tabId);if(t?.filePath)api.revealInFinder(t.filePath);return;}
    if(id==='tree-open'&&state._ctxTreePath){openFilePath(state._ctxTreePath);return;}
    if(id==='tree-copy-path'&&state._ctxTreePath){api.writeClipboard(state._ctxTreePath);notify('Path copied','success',1500);return;}
    if(id==='tree-reveal'&&state._ctxTreePath){api.revealInFinder(state._ctxTreePath);return;}
  });
}

// ── Menu listeners ────────────────────────────────────────────────────────────
function setupMenuListeners(){
  api.on('menu:new-file',()=>newFile());
  api.on('menu:save',()=>saveTab(getActiveTab()));
  api.on('menu:save-as',()=>saveTabAs(getActiveTab()));
  api.on('menu:save-all',()=>saveAllTabs());
  api.on('menu:close-tab',()=>{const t=getActiveTab();if(t)closeTab(t.id);});
  api.on('menu:find',()=>openFindBar(false));
  api.on('menu:replace',()=>openFindBar(true));
  api.on('menu:find-next',()=>findNext());
  api.on('menu:find-prev',()=>findPrev());
  api.on('menu:toggle-comment',()=>{const cm=getActiveCM();if(cm)cm.execCommand('toggleComment');});
  api.on('menu:goto-line',()=>showGotoLine());
  api.on('menu:duplicate-line',()=>{const cm=getActiveCM();if(cm)duplicateLine(cm);});
  api.on('menu:zoom-in',()=>zoomIn());
  api.on('menu:zoom-out',()=>zoomOut());
  api.on('menu:zoom-reset',()=>zoomReset());
  api.on('menu:toggle-wrap',()=>{state.settings.wordWrap=!state.settings.wordWrap;applyAllEditorSettings();persistSettings();});
  api.on('menu:zen-mode',()=>toggleZenMode());
  api.on('menu:settings',()=>showSettings());
  api.on('menu:about',()=>$('#about-overlay').classList.remove('hidden'));
  api.on('menu:command-palette',()=>showPalette());
  api.on('menu:toggle-sidebar',()=>toggleSidebar());
  api.on('menu:toggle-terminal',()=>toggleTerminal());
  api.on('menu:new-terminal',()=>{if(!state.terminalOpen)toggleTerminal();else{api.termKill();initTerminal();}});
  api.on('menu:clear-terminal',()=>$('#terminal-output').innerHTML='');
  api.on('menu:kill-terminal',()=>api.termKill());
  api.on('menu:goto-symbol',()=>showPalette());
  api.on('menu:next-tab',()=>{const i=state.tabs.findIndex(t=>t.id===state.activeId);const n=state.tabs[(i+1)%state.tabs.length];if(n)activateTab(n.id);});
  api.on('menu:prev-tab',()=>{const i=state.tabs.findIndex(t=>t.id===state.activeId);const p=state.tabs[(i-1+state.tabs.length)%state.tabs.length];if(p)activateTab(p.id);});
  api.on('file:opened',({filePath,content})=>{
    const existing=state.tabs.find(t=>t.filePath===filePath);
    if(existing){activateTab(existing.id);return;}
    const lang=detectLang(filePath);const title=filePath.split('/').pop().split('\\').pop();
    const tab=createTab({title,filePath,content,language:lang});activateTab(tab.id);refreshHomeRecent();
    if(state.settings.experimental.gitGutter)setTimeout(()=>updateGitGutter(tab),300);
  });
  api.on('folder:opened',folderPath=>{openFolder(folderPath);});
}

// ── Keyboard shortcuts ────────────────────────────────────────────────────────
function setupKeyboardShortcuts(){
  document.addEventListener('keydown',e=>{
    const mod=e.metaKey||e.ctrlKey;
    if(e.key==='Escape'){
      if(!$('#settings-overlay').classList.contains('hidden')){$('#settings-overlay').classList.add('hidden');return;}
      if(!$('#about-overlay').classList.contains('hidden')){$('#about-overlay').classList.add('hidden');return;}
      if(!$('#goto-overlay').classList.contains('hidden')){$('#goto-overlay').classList.add('hidden');return;}
      if(!$('#palette-overlay').classList.contains('hidden')){hidePalette();return;}
      if(state.findOpen){closeFindBar();return;}
      if(_langPopupVisible){$('#lang-popup').classList.remove('visible');_langPopupVisible=false;return;}
      if(state.zenMode){toggleZenMode();return;}
    }
    if(e.key==='`'&&e.ctrlKey){e.preventDefault();toggleTerminal();return;}
    if(mod&&e.key==='b'){e.preventDefault();toggleSidebar();return;}
    if(mod&&e.key==='Tab'&&!e.shiftKey){e.preventDefault();const i=state.tabs.findIndex(t=>t.id===state.activeId);const n=state.tabs[(i+1)%state.tabs.length];if(n)activateTab(n.id);return;}
    if(mod&&e.key==='Tab'&&e.shiftKey){e.preventDefault();const i=state.tabs.findIndex(t=>t.id===state.activeId);const p=state.tabs[(i-1+state.tabs.length)%state.tabs.length];if(p)activateTab(p.id);return;}
    if(mod&&e.key>='1'&&e.key<='9'){const i=parseInt(e.key)-1;if(state.tabs[i]){e.preventDefault();activateTab(state.tabs[i].id);}return;}
    if(mod&&e.shiftKey&&(e.key==='P'||e.key==='p')){e.preventDefault();showPalette();return;}
    if(mod&&e.shiftKey&&(e.key==='Z'||e.key==='z')){e.preventDefault();toggleZenMode();return;}
  });
}

// ── Drag & drop ───────────────────────────────────────────────────────────────
function setupDragDrop(){
  document.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';});
  document.addEventListener('drop',e=>{
    e.preventDefault();
    if(e.dataTransfer.files.length)[...e.dataTransfer.files].forEach(f=>openFilePath(f.path));
  });
}

// ── Window close check ────────────────────────────────────────────────────────
window._checkUnsaved=async()=>{
  await saveSession();
  const mod=state.tabs.filter(t=>t.modified);
  if(!mod.length)return true;
  const r=await api.confirm({title:'Unsaved Changes',message:`You have ${mod.length} unsaved file${mod.length>1?'s':''}. Save before closing?`,buttons:['Save All',"Don't Save",'Cancel']});
  if(r===0){await saveAllTabs();return true;}
  if(r===1)return true;
  return false;
};

// ── Global helpers for HTML onclick ──────────────────────────────────────────
window._newFile=()=>newFile();
window._openFileMenu=()=>{const d=document.createElement('input');d.type='file';d.onchange=async e=>{for(const f of e.target.files)await openFilePath(f.path);};d.click();};
window._openFolder=async()=>{
  const r=await api.readFolder('/');// triggers folder dialog via menu IPC
  // Actually trigger via keyboard → menu
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'O',metaKey:true,shiftKey:true,bubbles:true}));
};
window._showSettings=()=>showSettings();
window._loadThemeFile=async()=>{
  const r=await api.loadThemeFile();
  if(r.success&&r.theme){
    try{if(!r.theme.editor||!r.theme.ui)throw new Error('Invalid format');applyTheme(r.theme);state.settings.theme='__custom__';persistSettings();notify(`Theme applied: ${r.theme.name||'Custom'}`,'success');}
    catch(e){notify('Invalid theme: '+e.message,'error');}
  }
};

// ── Init ──────────────────────────────────────────────────────────────────────
async function init(){
  await loadSettings();
  const themeKey=state.settings.theme;
  applyTheme(state._savedThemeData||THEMES[themeKey]||THEMES['dark-plus']);
  showHomePage();refreshHomeRecent();renderHomeThemeSwatches();

  const restored=await restoreSession();
  if(!restored)showHomePage();

  setupMenuListeners();setupContextMenuHandler();setupDragDrop();setupKeyboardShortcuts();
  setupSidebarResize();setupTerminalResize();

  // Find bar
  $('#find-input').addEventListener('input',performSearch);
  $('#find-input').addEventListener('keydown',e=>{if(e.key==='Enter'){e.shiftKey?findPrev():findNext();}});
  $('#find-prev').addEventListener('click',findPrev);
  $('#find-next').addEventListener('click',findNext);
  $('#find-close').addEventListener('click',closeFindBar);
  $('#replace-one').addEventListener('click',replaceOne);
  $('#replace-all').addEventListener('click',replaceAll);
  $('#fc-case').addEventListener('click',()=>{$('#fc-case').classList.toggle('active');performSearch();});
  $('#fc-word').addEventListener('click',()=>{$('#fc-word').classList.toggle('active');performSearch();});
  $('#fc-regex').addEventListener('click',()=>{$('#fc-regex').classList.toggle('active');performSearch();});
  $('#replace-input').addEventListener('keydown',e=>{if(e.key==='Enter')replaceOne();});

  // Tab bar
  $('#new-tab-btn').addEventListener('click',()=>newFile());
  $('#settings-btn').addEventListener('click',()=>showSettings());
  $('#sidebar-btn').addEventListener('click',()=>toggleSidebar());
  $('#terminal-btn').addEventListener('click',()=>toggleTerminal());
  $('#open-folder-btn').addEventListener('click',()=>{
    // Trigger folder open via menu
    const evt=new CustomEvent('nc:open-folder');document.dispatchEvent(evt);
  });
  document.addEventListener('nc:open-folder',async()=>{
    // Use keyboard shortcut to trigger menu item
    // We just call the IPC directly by reopening with a hack:
    const inp=document.createElement('input');inp.type='file';(inp).webkitdirectory=true;
    inp.onchange=e=>{if(e.target.files[0])openFolder(e.target.files[0].path.split('/').slice(0,-1).join('/'));};
    // Actually use the api — but we can't from renderer without an IPC call for folder dialog.
    // Instead, dispatch menu via keyboard
  });

  // Settings modal
  $('#settings-close').addEventListener('click',()=>$('#settings-overlay').classList.add('hidden'));
  $('#settings-overlay').addEventListener('click',e=>{if(e.target===$('#settings-overlay'))$('#settings-overlay').classList.add('hidden');});
  $$('.snav').forEach(btn=>btn.addEventListener('click',()=>{$$('.snav').forEach(b=>b.classList.remove('active'));btn.classList.add('active');_currentSection=btn.dataset.section;renderSettingsSection(btn.dataset.section);}));

  // About / Goto
  $('#about-close').addEventListener('click',()=>$('#about-overlay').classList.add('hidden'));
  $('#about-overlay').addEventListener('click',e=>{if(e.target===$('#about-overlay'))$('#about-overlay').classList.add('hidden');});
  $('#goto-close').addEventListener('click',()=>$('#goto-overlay').classList.add('hidden'));
  $('#goto-overlay').addEventListener('click',e=>{if(e.target===$('#goto-overlay'))$('#goto-overlay').classList.add('hidden');});
  $('#goto-btn').addEventListener('click',doGotoLine);
  $('#goto-input').addEventListener('keydown',e=>{if(e.key==='Enter')doGotoLine();});

  // Palette
  $('#palette-overlay').addEventListener('click',e=>{if(e.target===$('#palette-overlay'))hidePalette();});
  $('#palette-input').addEventListener('input',e=>filterPalette(e.target.value));
  $('#palette-input').addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();_palSel=Math.min(_palSel+1,_palFiltered.length-1);renderPalette();}
    if(e.key==='ArrowUp'){e.preventDefault();_palSel=Math.max(_palSel-1,0);renderPalette();}
    if(e.key==='Enter'&&_palFiltered[_palSel]){hidePalette();_palFiltered[_palSel].action();}
    if(e.key==='Escape')hidePalette();
  });

  // Status bar
  $('#st-cursor').addEventListener('click',()=>showGotoLine());
  $('#st-lang').addEventListener('click',()=>showLangPopup());
  document.addEventListener('click',e=>{if(_langPopupVisible&&!e.target.closest('#lang-popup')&&e.target.id!=='st-lang'){$('#lang-popup').classList.remove('visible');_langPopupVisible=false;}});

  // Open folder button (proper)
  $('#open-folder-btn').onclick=()=>{
    // Send Cmd+Shift+O to trigger the menu
    api.on&&void 0;
    // The cleanest approach: use an input[type=file][webkitdirectory]
    const inp=document.createElement('input');inp.type='file';inp.setAttribute('webkitdirectory','');
    inp.onchange=e=>{
      if(e.target.files&&e.target.files[0]){
        // Get folder path from first file
        const fp=e.target.files[0].path;
        const folder=fp.substring(0,fp.lastIndexOf('/'));
        openFolder(folder);
      }
    };
    inp.click();
  };

  // Terminal clear/kill buttons
  $('#terminal-clear').addEventListener('click',()=>$('#terminal-output').innerHTML='');
  $('#terminal-kill').addEventListener('click',()=>{api.termKill();state._termReady=false;appendTerminal('\r\n[Terminal killed]\r\n','err');});
}

init();
