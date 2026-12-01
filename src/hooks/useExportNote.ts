import { useState } from 'react'
import { downloadBlob } from '../lib/downloadFile'
import { createNoteExport } from '../lib/noteExport'
import type { Note } from '../types/note'
import { useToast } from './useToast'

export function useExportNote (note: Note) {
  const { showToast } = useToast()
  const [exporting, setExporting] = useState(false)

  async function exportNote () {
    setExporting(true)
    try {
      const file = await createNoteExport(note)
      if (!file) {
        showToast('La nota está vacía, no hay nada que exportar', 'warning')
        return
      }

      downloadBlob(file.blob, file.fileName)
      showToast('Nota exportada')
    } catch {
      showToast('No se pudo exportar la nota', 'warning')
    } finally {
      setExporting(false)
    }
  }

  return { exportNote, exporting }
}