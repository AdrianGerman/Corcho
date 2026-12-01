import { useNavigate } from "react-router-dom"
import { renameNote } from "../../lib/notes"
import { moveNoteToTrash, restoreNoteFromTrash } from "../../lib/trash"
import { useToast } from "../../hooks/useToast"
import type { Note } from "../../types/note"
import { Button } from "../ui/Button"
import { EditableTitle } from "../ui/EditableTitle"
import { ExportNoteButton } from "./ExportNoteButton"

interface NoteHeaderProps {
  note: Note
}

export function NoteHeader({ note }: NoteHeaderProps) {
  const navigate = useNavigate()
  const { showToast } = useToast()

  async function handleDelete() {
    await moveNoteToTrash(note.id)
    showToast("Nota movida a la papelera", "danger", {
      label: "Deshacer",
      onClick: async () => {
        await restoreNoteFromTrash(note.id)
        showToast("Nota restaurada")
      },
    })
    navigate("/")
  }

  return (
    <header className="flex items-center justify-between gap-4 border-b border-(--border) bg-(--surface-raised) px-6 py-4">
      <EditableTitle
        value={note.name}
        onSave={(newName) => renameNote(note.id, newName)}
        placeholder="Sin título"
        className="flex-1 text-xl"
      />
      <div className="flex shrink-0 items-center gap-3">
        <ExportNoteButton note={note} />
        <Button variant="link-danger" onClick={handleDelete}>
          Eliminar
        </Button>
      </div>
    </header>
  )
}
