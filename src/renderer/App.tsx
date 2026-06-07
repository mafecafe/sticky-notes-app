import React, { useCallback, useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import StickyNote from './components/StickyNote';
import type { Note } from '../shared/types';

const DEFAULT_NOTE: Note = {
  id: uuidv4(),
  color: '#FAFAF5',
  position: { x: 100, y: 100 },
  size: { width: 300, height: 400 },
  items: [],
};

export default function App(): JSX.Element {
  const [note, setNote] = useState<Note>(DEFAULT_NOTE);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    window.electronAPI.loadNotes().then((notes) => {
      if (notes.length > 0) {
        setNote(notes[0]);
      }
    });
  }, []);

  const persistNotes = useCallback((updated: Note) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      window.electronAPI.saveNotes([updated]);
    }, 500);
  }, []);

  const handleNoteChange = useCallback(
    (updated: Note) => {
      setNote(updated);
      persistNotes(updated);
    },
    [persistNotes]
  );

  return <StickyNote note={note} onChange={handleNoteChange} />;
}
