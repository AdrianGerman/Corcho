import { Download } from "lucide-react"
import { useExportNote } from "../../hooks/useExportNote"
import { noteExportLabels } from "../../lib/noteExport"
import type { Note } from "../../types/note"
import { Button } from "../ui/Button"

interface ExportNoteButtonProps {
  note: Note
}

export function ExportNoteButton({ note }: ExportNoteButtonProps) {
  const { exportNote, exporting } = useExportNote(note)

  return (
    <Button
      variant="secondary"
      className="flex items-center gap-1.5"
      disabled={exporting}
      title={`Exportar como ${noteExportLabels[note.type]}`}
      onClick={exportNote}
    >
      <Download className="size-4" />
      Exportar
    </Button>
  )
}
