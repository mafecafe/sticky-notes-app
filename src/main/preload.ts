import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  loadNotes: () => ipcRenderer.invoke('notes:load'),
  saveNotes: (notes: unknown) => ipcRenderer.invoke('notes:save', notes),
  moveWindow: (x: number, y: number) => ipcRenderer.invoke('window:move', { x, y }),
  getPosition: () => ipcRenderer.invoke('window:get-position'),
});
