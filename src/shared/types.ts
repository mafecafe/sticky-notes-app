export interface NoteItem {
  id: string;
  type: 'text' | 'todo';
  content: string;
  done?: boolean;
}

export interface NotePosition {
  x: number;
  y: number;
}

export interface NoteSize {
  width: number;
  height: number;
}

export interface Note {
  id: string;
  color: string;
  position: NotePosition;
  size: NoteSize;
  items: NoteItem[];
}

export interface NotesFile {
  notes: Note[];
}

export interface WindowApi {
  loadNotes: () => Promise<Note[]>;
  saveNotes: (notes: Note[]) => Promise<void>;
  moveWindow: (x: number, y: number) => Promise<void>;
  getPosition: () => Promise<{ x: number; y: number }>;
}

declare global {
  interface Window {
    electronAPI: WindowApi;
  }
}
