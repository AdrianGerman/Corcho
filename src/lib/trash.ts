import { db } from './db'
import { getTrashDaysLeft, TRASH_RETENTION_MS } from './trashRetention'
import type { Note } from '../types/note'
import type { TrashEntry } from '../types/trash'

export async function moveNotesToTrash (ids: string[]) {
  await db.transaction('rw', db.notes, db.trash, async () => {
    const notes = (await db.notes.bulkGet(ids)).filter(
      (note): note is Note => note !== undefined,
    )
    const deletedAt = Date.now()

    await db.trash.bulkPut(notes.map((note) => ({ ...note, deletedAt })))
    await db.notes.bulkDelete(notes.map((note) => note.id))
  })
}

export function moveNoteToTrash (id: string) {
  return moveNotesToTrash([id])
}

export async function restoreNoteFromTrash (id: string) {
  await db.transaction(
    'rw',
    db.notes,
    db.trash,
    db.folders,
    db.tags,
    async () => {
      const trashed = await db.trash.get(id)
      if (!trashed) return

      const { deletedAt: _deletedAt, ...note } = trashed

      const folder = note.folderId
        ? await db.folders.get(note.folderId)
        : undefined
      const existingTags = await db.tags.bulkGet(note.tagIds)

      await db.notes.put({
        ...note,
        folderId: folder ? note.folderId : null,
        tagIds: note.tagIds.filter((_, index) => existingTags[index]),
      })
      await db.trash.delete(id)
    },
  )
}

export async function restoreNotesFromTrash (ids: string[]) {
  for (const id of ids) {
    await restoreNoteFromTrash(id)
  }
}

export async function deleteNotePermanently (id: string) {
  await db.trash.delete(id)
}

export async function emptyTrash () {
  await db.trash.clear()
}

export async function purgeExpiredTrash () {
  const cutoff = Date.now() - TRASH_RETENTION_MS
  await db.trash.where('deletedAt').below(cutoff).delete()
}

export async function listTrashEntries (): Promise<TrashEntry[]> {
  const now = Date.now()
  const trashedNotes = await db.trash.orderBy('deletedAt').reverse().toArray()

  return trashedNotes.map((note) => ({
    note,
    daysLeft: getTrashDaysLeft(note.deletedAt, now),
  }))
}