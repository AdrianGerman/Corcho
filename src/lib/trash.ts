/* eslint-disable @typescript-eslint/no-unused-vars */
import { db } from './db'
import { getTrashDaysLeft, TRASH_RETENTION_MS } from './trashRetention'
import type { Note } from '../types/note'
import type { TrashEntry } from '../types/trash'

async function readNotes (ids: string[]): Promise<Note[]> {
  const notes = await Promise.all(ids.map((id) => db.notes.get(id)))
  return notes.filter((note): note is Note => note !== undefined)
}

async function assertNotesMoved (ids: string[]) {
  const stillInNotes = (await readNotes(ids)).length
  if (stillInNotes > 0) {
    throw new Error('La nota sigue en la base de datos después de borrarla')
  }

  const inTrash = await Promise.all(ids.map((id) => db.trash.get(id)))
  if (inTrash.some((entry) => entry === undefined)) {
    throw new Error('La nota no llegó a la papelera')
  }
}

export async function moveNotesToTrash (ids: string[]) {
  const notes = await readNotes(ids)
  if (notes.length !== ids.length) {
    throw new Error(
      `No se encontró la nota en la base de datos (se buscaron ${ids.length}, aparecieron ${notes.length})`,
    )
  }

  const deletedAt = Date.now()
  await db.transaction('rw', db.notes, db.trash, async () => {
    await db.trash.bulkPut(notes.map((note) => ({ ...note, deletedAt })))
    await db.notes.bulkDelete(ids)
  })

  await assertNotesMoved(ids)
}

export function moveNoteToTrash (id: string) {
  return moveNotesToTrash([id])
}

export async function restoreNoteFromTrash (id: string) {
  const trashed = await db.trash.get(id)
  if (!trashed) return

  const { deletedAt: _deletedAt, ...note } = trashed

  const folder = note.folderId
    ? await db.folders.get(note.folderId)
    : undefined
  const existingTags = await Promise.all(
    note.tagIds.map((tagId) => db.tags.get(tagId)),
  )

  await db.transaction('rw', db.notes, db.trash, async () => {
    await db.notes.put({
      ...note,
      folderId: folder ? note.folderId : null,
      tagIds: note.tagIds.filter((_, index) => existingTags[index]),
    })
    await db.trash.delete(id)
  })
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