import { db } from './db'
import { createNote, updateCanvasThumbnail } from './notes'
import type { Note } from '../types/note'

export async function duplicateNote (id: string): Promise<Note | null> {
  const source = await db.notes.get(id)
  if (!source) return null

  const copy = await createNote({
    name: `${source.name} (copia)`,
    type: source.type,
    folderId: source.folderId,
    tagIds: [...source.tagIds],
    content: structuredClone(source.content),
  })

  if (source.type === 'canvas' && source.thumbnail) {
    await updateCanvasThumbnail(copy.id, source.thumbnail)
  }

  return copy
}