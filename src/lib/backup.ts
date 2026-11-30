import { db } from './db'
import { downloadBlob } from './downloadFile'
import { formatFileDate } from './formatDate'
import { BACKUP_VERSION } from './parseBackup'
import type { BackupFile } from '../types/backup'

export type RestoreMode = 'merge' | 'replace'

export async function createBackup (): Promise<BackupFile> {
  const [folders, tags, notes] = await db.transaction(
    'r',
    db.folders,
    db.tags,
    db.notes,
    () =>
      Promise.all([
        db.folders.toArray(),
        db.tags.toArray(),
        db.notes.toArray(),
      ]),
  )

  return {
    app: 'corcho',
    version: BACKUP_VERSION,
    exportedAt: Date.now(),
    folders,
    tags,
    notes,
  }
}

export function downloadBackup (backup: BackupFile) {
  const blob = new Blob([JSON.stringify(backup)], {
    type: 'application/json',
  })
  downloadBlob(
    blob,
    `corcho-respaldo-${formatFileDate(backup.exportedAt)}.json`,
  )
}

export async function restoreBackup (backup: BackupFile, mode: RestoreMode) {
  await db.transaction('rw', db.folders, db.tags, db.notes, async () => {
    if (mode === 'replace') {
      await Promise.all([
        db.folders.clear(),
        db.tags.clear(),
        db.notes.clear(),
      ])
    }

    await db.folders.bulkPut(backup.folders)
    await db.tags.bulkPut(backup.tags)
    await db.notes.bulkPut(backup.notes)
  })
}