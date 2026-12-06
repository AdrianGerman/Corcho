import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { importMarkdownFile } from '../lib/importNote'
import type { Note } from '../types/note'
import { useToast } from './useToast'

export function useImportMarkdown (folderId: string | null) {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [importing, setImporting] = useState(false)

  async function importFiles (files: File[]) {
    if (!files.length) return
    setImporting(true)

    const imported: Note[] = []
    let failed = 0

    for (const file of files) {
      try {
        imported.push(await importMarkdownFile(file, folderId))
      } catch {
        failed += 1
      }
    }

    setImporting(false)

    if (imported.length === 1 && failed === 0) {
      showToast('Nota importada')
      navigate(`/note/${imported[0].id}`)
      return
    }

    if (imported.length > 0) {
      showToast(
        imported.length === 1
          ? '1 nota importada'
          : `${imported.length} notas importadas`,
      )
    }

    if (failed > 0) {
      showToast(
        failed === 1
          ? 'No se pudo importar 1 archivo (vacío o de más de 2 MB)'
          : `No se pudieron importar ${failed} archivos (vacíos o de más de 2 MB)`,
        'warning',
      )
    }
  }

  return { importFiles, importing }
}