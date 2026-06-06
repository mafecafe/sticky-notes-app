# Sticky Notes

A local-only desktop sticky notes app built with Electron, React, and TypeScript. No server. No accounts. No telemetry. Your notes stay on your machine.

## What it does

- Frameless always-on-top window that acts as a sticky note on your desktop
- Add freeform text blocks or checkable todo items to each note
- Notes auto-save to a local JSON file in your OS user-data directory
- System tray icon to show/hide the note or quit
- Drag the note by its header bar to reposition it

## Stack

| Layer | Technology |
|---|---|
| Desktop shell | Electron (via electron-forge) |
| UI | React 18 + TypeScript |
| Bundler | Vite (via @electron-forge/plugin-vite) |
| IPC validation | zod |
| ID generation | uuid |
| Persistence | JSON file in app.getPath('userData') |

## Running locally

```bash
npm install
npm start
```

Requires Node.js 18+ and npm 8+.

## Building a distributable

```bash
npm run make
```

Output is placed in `out/`. On macOS this produces a `.zip` in `out/make/zip/darwin/`.

## Security

- `nodeIntegration: false` — the renderer has zero access to Node.js APIs
- `contextIsolation: true` — renderer and main process run in separate JavaScript contexts
- `sandbox: true` — renderer process is OS-level sandboxed
- All cross-process communication goes through an explicit `contextBridge` allowlist in `src/main/preload.ts`
- All data sent from the renderer is validated with zod schemas before touching the file system
- File paths are constructed exclusively in the main process; the renderer never supplies a path
- Content Security Policy blocks all remote resource loading

## Project structure

```
src/
  main/
    index.ts      # Electron main process entry
    ipc.ts        # IPC handlers with zod validation
    store.ts      # JSON file read/write
    preload.ts    # contextBridge definitions
    logger.ts     # Dev-only logger
  renderer/
    index.tsx     # React entry point
    App.tsx       # Root component
    components/   # UI components
    styles/       # CSS
  shared/
    types.ts      # Shared TypeScript interfaces
assets/
  tray-icon.png   # System tray icon
```
