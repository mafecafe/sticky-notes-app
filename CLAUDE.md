# CLAUDE.md — Sticky Notes App

## Project Overview
Local-only desktop sticky notes app. No server, no API, no telemetry.
Built with Electron + React + TypeScript.

## Architecture Decisions
| Decision | Choice | Reason |
|---|---|---|
| Framework | Electron | Easiest cross-platform desktop setup |
| UI | React + TypeScript | Component model maps well to note cards |
| Persistence | Local JSON file | No database needed; survives reinstalls |
| Styling | Plain CSS | No design system overhead for MVP |
| IPC | Electron contextBridge | Secure renderer <-> main communication |
| Payload validation | zod | Prevent malformed data reaching the file system |

## Security Constraints
- `nodeIntegration` is false — the renderer has no access to Node.js APIs
- `contextIsolation` is true — renderer and main run in separate JS contexts
- `sandbox` is true — renderer process is OS-sandboxed
- All IPC channels are explicitly allowlisted in preload.ts; none are dynamic
- File paths are never supplied by the renderer
- All renderer payloads are validated with zod before use
- CSP blocks all remote resource loading
- Tray actions are handled in main process only

## Core Commands
- `npm start` — run in development
- `npm run make` — build distributable
- `npm test` — run tests (if added)

## File Roles
- `src/main/index.ts` — Electron entry, window lifecycle
- `src/main/ipc.ts` — all IPC channel handlers, zod validation lives here
- `src/main/store.ts` — read/write notes.json, path constructed here only
- `src/main/preload.ts` — contextBridge bridge, no logic
- `src/main/logger.ts` — dev-only logger utility
- `src/renderer/App.tsx` — UI root
- `src/shared/types.ts` — shared types, never import main-process modules here

## Change Log
| Date | Change | Why |
|---|---|---|
| 2026-06-07 | Initial scaffold | Project start |

## Known Constraints
- Window must be frameless; drag is handled via `-webkit-app-region: drag`
- Renderer cannot access file system directly; always go through IPC
- notes.json lives in Electron's `app.getPath('userData')` — path never leaves main process
- sandbox: true may require adjusting preload bundling — use Electron Forge's built-in preload handling
