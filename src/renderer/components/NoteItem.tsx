import React, { useCallback } from 'react';
import type { NoteItem as NoteItemType } from '../../shared/types';

interface Props {
  item: NoteItemType;
  onChange: (updated: NoteItemType) => void;
  onDelete: (id: string) => void;
}

export default function NoteItem({ item, onChange, onDelete }: Props): JSX.Element {
  const handleContentChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      onChange({ ...item, content: e.target.value });
    },
    [item, onChange]
  );

  const handleDoneChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange({ ...item, done: e.target.checked });
    },
    [item, onChange]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Delete' && (e.metaKey || e.ctrlKey)) {
        onDelete(item.id);
      }
    },
    [item.id, onDelete]
  );

  if (item.type === 'todo') {
    return (
      <div className="note-item note-item--todo">
        <input
          type="checkbox"
          checked={item.done ?? false}
          onChange={handleDoneChange}
          className="todo-checkbox"
        />
        <input
          type="text"
          value={item.content}
          onChange={handleContentChange}
          onKeyDown={handleKeyDown}
          className={`todo-text${item.done ? ' todo-text--done' : ''}`}
          placeholder="Todo item..."
        />
      </div>
    );
  }

  return (
    <div className="note-item note-item--text">
      <textarea
        value={item.content}
        onChange={handleContentChange}
        onKeyDown={handleKeyDown}
        className="text-area"
        placeholder="Write something..."
        rows={3}
      />
    </div>
  );
}
