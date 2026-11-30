import type { Editor } from 'tldraw'

const editors = new Map<string, Editor>()

export function registerCanvasEditor (noteId: string, editor: Editor) {
  editors.set(noteId, editor)

  return () => {
    if (editors.get(noteId) === editor) editors.delete(noteId)
  }
}

export function getCanvasEditor (noteId: string) {
  return editors.get(noteId)
}