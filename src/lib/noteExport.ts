import type { Note, NoteType } from '../types/note'
import { getCanvasEditor } from './canvasEditorRegistry'
import { renderCanvasPng } from './canvasExport'
import { toFileName } from './fileName'
import { noteToMarkdown } from './markdown/noteToMarkdown'

export interface NoteExportFile {
  blob: Blob
  fileName: string
}

export const noteExportLabels: Record<NoteType, string> = {
  canvas: 'imagen PNG',
  list: 'Markdown (.md)',
  document: 'Markdown (.md)',
}

export async function createNoteExport (
  note: Note,
): Promise<NoteExportFile | null> {
  const baseName = toFileName(note.name)

  switch (note.type) {
    case 'canvas': {
      const editor = getCanvasEditor(note.id)
      if (!editor) throw new Error('La pizarra todavía no está lista')

      const blob = await renderCanvasPng(editor)
      return blob ? { blob, fileName: `${baseName}.png` } : null
    }
    case 'list':
    case 'document': {
      const markdown = noteToMarkdown(note)
      if (!markdown) return null

      return {
        blob: new Blob([markdown], { type: 'text/markdown;charset=utf-8' }),
        fileName: `${baseName}.md`,
      }
    }
  }
}