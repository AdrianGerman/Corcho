import { db } from './db'
import type { TagColorKey } from './tagColors'

export async function setTagColor (id: string, color: TagColorKey) {
  await db.tags.update(id, { color })
}