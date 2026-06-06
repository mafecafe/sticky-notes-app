import { ipcMain, BrowserWindow } from 'electron';
import { z } from 'zod';
import { readNotes, writeNotes } from './store';

const noteItemSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(['text', 'todo']),
  content: z.string(),
  done: z.boolean().optional(),
});

const noteSchema = z.object({
  id: z.string().uuid(),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  position: z.object({ x: z.number(), y: z.number() }),
  size: z.object({ width: z.number().positive(), height: z.number().positive() }),
  items: z.array(noteItemSchema),
});

const notesArraySchema = z.array(noteSchema);

const windowMoveSchema = z.object({
  x: z.number(),
  y: z.number(),
});

export function registerIpcHandlers(getMainWindow: () => BrowserWindow | null): void {
  ipcMain.handle('notes:load', () => {
    return readNotes();
  });

  ipcMain.handle('notes:save', (_event, payload: unknown) => {
    const result = notesArraySchema.safeParse(payload);
    if (!result.success) {
      console.error('[ipc] notes:save validation failed:', result.error.flatten());
      return;
    }
    writeNotes(result.data);
  });

  ipcMain.handle('window:move', (_event, payload: unknown) => {
    const result = windowMoveSchema.safeParse(payload);
    if (!result.success) {
      console.error('[ipc] window:move validation failed:', result.error.flatten());
      return;
    }
    const win = getMainWindow();
    if (win) {
      win.setPosition(Math.round(result.data.x), Math.round(result.data.y));
    }
  });

  ipcMain.handle('window:get-position', (_event) => {
    const win = getMainWindow();
    if (!win) return { x: 0, y: 0 };
    const [x, y] = win.getPosition();
    return { x, y };
  });
}
