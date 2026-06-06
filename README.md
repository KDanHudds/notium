# Notium Suite

A suite of two text editors built with Electron and CodeMirror 5.

| App | Purpose | Launch |
|-----|---------|--------|
| **Notium** | Clean text editor for everyday writing | `npm run notium` |
| **Notium Code** | Programmer's editor with file tree, terminal & git | `npm run notium-code` |

## Quick start

```bash
# Run Notium (text editor)
cd apps/notium && npm install && npm start

# Run Notium Code (code editor)
cd apps/notium-code && npm install && npm start
```

Or from the repo root after installing:
```bash
npm run notium
npm run notium-code
```

## Features

### Notium
- Multi-tab editing with drag-to-reorder
- Syntax highlighting (17+ languages)
- Find & replace with regex
- 6 built-in themes + JSON theme loading/sharing
- Word/selection highlight
- Native right-click context menus (editor + tabs)
- Session restore, auto-save
- Command palette, zen mode

### Notium Code *(everything in Notium, plus)*
- **File tree sidebar** — browse and open project files
- **Git gutter** — see changed lines (add/modify/delete) at a glance
- **Breadcrumb bar** — current file path with folder navigation
- **Integrated terminal** — run commands without leaving the editor
- **Column rulers** — vertical guides at 80 and 120 characters
- **Git branch** in status bar
- 6 code-focused built-in themes (includes GitHub Dark)

## Themes

Themes are JSON files. Load via **Settings → Themes → Load Theme File…**  
Example themes are in `apps/notium/example-themes/`.

Share themes by sending the `.json` file — recipients load it the same way.

**Theme format:**
```json
{
  "name": "My Theme", "author": "You", "type": "dark",
  "editor": { "bg": "#1e1e1e", "fg": "#d4d4d4", "keyword": "#569cd6", ... },
  "ui":     { "bg": "#1e1e1e", "tabBar": "#2d2d2d", "accent": "#007acc", ... }
}
```

## Build installers

**macOS:**
```bash
bash installer/build-suite.sh
```

**Windows:**
```powershell
.\installer\build-suite.ps1
```

Individual builds:
```bash
npm run build:notium       # builds Notium only
npm run build:notium-code  # builds Notium Code only
npm run build              # builds both
```

Installers land in `apps/<name>/dist/`.

## Repo structure

```
notium-suite/
├── apps/
│   ├── notium/          # Text editor
│   └── notium-code/     # Code editor
├── installer/           # Build scripts
├── package.json         # Root workspace
└── README.md
```

## Author

Made by [@kdanhudds](https://github.com/kdanhudds)
