import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../lib/db'

export function usePinnedNotes () {
  const notes = useLiveQuery(() => db.notes.orderBy('pinnedAt').toArray(), [])
  return notes ?? []
}