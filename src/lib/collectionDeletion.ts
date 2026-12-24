import { db } from './db'
import { moveNotesToTrash, restoreNotesFromTrash } from './trash'

export type UndoDeletion = () => Promise<void>

export async function deleteFolderWithNotes (
  folderId: string,
): Promise<UndoDeletion> {
  const folder = await db.folders.get(folderId)
  const noteIds = await db.notes.where('folderId').equals(folderId).primaryKeys()

  await moveNotesToTrash(noteIds)
  await db.folders.delete(folderId)

  return async () => {
    if (folder) await db.folders.put(folder)
    await restoreNotesFromTrash(noteIds)
  }
}

export async function deleteTagWithNotes (
  tagId: string,
): Promise<UndoDeletion> {
  const tag = await db.tags.get(tagId)
  const noteIds = await db.notes.where('tagIds').equals(tagId).primaryKeys()

  await moveNotesToTrash(noteIds)
  await db.tags.delete(tagId)

  return async () => {
    if (tag) await db.tags.put(tag)
    await restoreNotesFromTrash(noteIds)
  }
}