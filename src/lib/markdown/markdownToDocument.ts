import { generateJSON, type JSONContent } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import { marked } from 'marked'

const extensions = [StarterKit]

export function markdownToDocument (markdown: string): JSONContent {
  const html = marked.parse(markdown, { async: false, gfm: true }) as string
  return generateJSON(html, extensions)
}