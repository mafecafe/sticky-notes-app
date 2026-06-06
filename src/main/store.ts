import { app } from 'electron';
import * as fs from 'fs';
import * as path from 'path';
import type { Note, NotesFile } from '../shared/types';

function getNotesPath(): string {
  return path.join(app.getPath('userData'), 'notes.json');
}

export function readNotes(): Note[] {
  const filePath = getNotesPath();
  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as NotesFile;
    return parsed.notes ?? [];
  } catch {
    return [];
  }
}

export function writeNotes(notes: Note[]): void {
  const filePath = getNotesPath();
  const data: NotesFile = { notes };
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
