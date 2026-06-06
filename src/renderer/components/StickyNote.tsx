import React, { useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Note, NoteItem } from '../../shared/types';
import DragHandle from './DragHandle';
import NoteItemComponent from './NoteItem';

interface Props {
  note: Note;
  onChange: (updated: Note) => void;
}

export default function StickyNote({ note, onChange }: Props): JSX.Element {
  const addTextItem = useCallback(() => {
    const newItem: NoteItem = { id: uuidv4(), type: 'text', content: '' };
    onChange({ ...note, items: [...note.items, newItem] });
  }, [note, onChange]);

  const addTodoItem = useCallback(() => {
    const newItem: NoteItem = { id: uuidv4(), type: 'todo', content: '', done: false };
    onChange({ ...note, items: [...note.items, newItem] });
  }, [note, onChange]);

  const handleItemChange = useCallback(
    (updated: NoteItem) => {
      const items = note.items.map((i) => (i.id === updated.id ? updated : i));
      onChange({ ...note, items });
    },
    [note, onChange]
  );

  const handleItemDelete = useCallback(
    (id: string) => {
      const items = note.items.filter((i) => i.id !== id);
      onChange({ ...note, items });
    },
    [note, onChange]
  );

  return (
    <div className="sticky-note" style={{ backgroundColor: note.color }}>
      <DragHandle />
      <div className="note-body">
        {note.items.map((item) => (
          <NoteItemComponent
            key={item.id}
            item={item}
            onChange={handleItemChange}
            onDelete={handleItemDelete}
          />
        ))}
      </div>
      <div className="note-actions">
        <button className="action-btn" onClick={addTextItem} title="Add text block">
          + Text
        </button>
        <button className="action-btn" onClick={addTodoItem} title="Add todo item">
          + Todo
        </button>
      </div>
    </div>
  );
}
