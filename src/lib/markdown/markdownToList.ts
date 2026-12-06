import type { ListItem } from '../../types/note'
import { unescapeMarkdown } from './escapeMarkdown'

const TASK_LINE = /^[-*+]\s+\[([ xX])\]\s*(.*)$/

export function markdownToList (markdown: string): ListItem[] | null {
  const lines = markdown
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  if (!lines.length) return null

  const items: ListItem[] = []

  for (const line of lines) {
    const match = TASK_LINE.exec(line)
    if (!match) return null

    const text = unescapeMarkdown(match[2]).trim()
    if (!text) continue

    items.push({
      id: crypto.randomUUID(),
      text,
      done: match[1] !== ' ',
      order: items.length,
    })
  }

  return items.length ? items : null
}