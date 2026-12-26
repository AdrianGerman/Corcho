import { useNavigate } from "react-router-dom"
import { Copy } from "lucide-react"
import { renameNote } from "../../lib/notes"
import { moveNoteToTrash, restoreNoteFromTrash } from "../../lib/trash"
import { useActionRunner } from "../../hooks/useActionRunner"
import { useDuplicateNote } from "../../hooks/useDuplicateNote"
import { useToast } from "../../hooks/useToast"
import { Button } from "../ui/Button"
import { EditableTitle } from "../ui/EditableTitle"

interface NoteHeaderProps {
  noteId: string
  name: string
}

export function NoteHeader({ noteId, name }: NoteHeaderProps) {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const runAction = useActionRunner()
  const duplicateNote = useDuplicateNote()

  function handleDelete() {
    return runAction(async () => {
      await moveNoteToTrash(noteId)
      showToast("Nota movida a la papelera", "danger", {
        label: "Deshacer",
        onClick: async () => {
          await restoreNoteFromTrash(noteId)
          showToast("Nota restaurada")
        },
      })
      navigate("/")
    }, "No se pudo eliminar la nota")
  }

  return (
    <header className="flex items-center justify-between gap-4 border-b border-(--border) bg-(--surface-raised) px-6 py-4">
      <EditableTitle
        value={name}
        onSave={(newName) => renameNote(noteId, newName)}
        placeholder="Sin título"
        className="flex-1 text-xl"
      />
      <Button
        variant="ghost"
        className="flex shrink-0 items-center gap-2"
        onClick={() => duplicateNote(noteId)}
      >
        <Copy className="size-4" />
        Duplicar
      </Button>
      <Button variant="link-danger" className="shrink-0" onClick={handleDelete}>
        Eliminar
      </Button>
    </header>
  )
}
