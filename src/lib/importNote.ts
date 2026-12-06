import { serializeDocumentContent } from './documentContent'
import { markdownToDocument } from './markdown/markdownToDocument'
import { markdownToList } from './markdown/markdownToList'
import { createNote } from './notes'
import type { Note } from '../types/note'

export const MAX_IMPORT_FILE_BYTES = 2 * 1024 * 1024

function toNoteName (fileName: string) {
  return fileName.replace(/\.(md|markdown|txt)$/i, '').trim()
}

function normalizeText (text: string) {
  return text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
}

export async function importMarkdownFile (
  file: File,
  folderId: string | null,
): Promise<Note> {
  if (file.size > MAX_IMPORT_FILE_BYTES) {
    throw new Error('El archivo es demasiado grande')
  }

  const markdown = normalizeText(await file.text())
  if (!markdown.trim()) throw new Error('El archivo está vacío')

  const name = toNoteName(file.name)
  const items = markdownToList(markdown)

  if (items) {
    return createNote({
      name,
      type: 'list',
      folderId,
      tagIds: [],
      content: items,
    })
  }

  return createNote({
    name,
    type: 'document',
    folderId,
    tagIds: [],
    content: serializeDocumentContent(markdownToDocument(markdown)),
  })
}