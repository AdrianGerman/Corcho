import { useState, type FormEvent } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { useLiveQuery } from "dexie-react-hooks"
import { db } from "../lib/db"
import { createFolder, renameFolder } from "../lib/notes"
import { useToast } from "../hooks/useToast"
import { ImportNotesButton } from "../components/note/ImportNotesButton"
import { SortedNoteGrid } from "../components/note/SortedNoteGrid"
import { DeleteFolderDialog } from "../components/folder/DeleteFolderDialog"
import { FolderGrid } from "../components/folder/FolderGrid"
import { Button } from "../components/ui/Button"
import { EditableTitle } from "../components/ui/EditableTitle"
import { TextInput } from "../components/ui/TextInput"

export function FolderPage() {
  const { folderId } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [newFolderName, setNewFolderName] = useState("")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const folders = useLiveQuery(() => db.folders.toArray(), [])
  const notes = useLiveQuery(
    () =>
      folderId
        ? db.notes.where("folderId").equals(folderId).toArray()
        : db.notes.toArray(),
    [folderId],
  )

  async function handleCreateFolder(e: FormEvent) {
    e.preventDefault()
    if (!newFolderName.trim()) return
    await createFolder(newFolderName)
    setNewFolderName("")
    showToast("Carpeta creada")
  }

  if (!folderId) {
    return (
      <div className="p-6">
        <h2 className="mb-3 text-lg font-semibold text-(--text)">Carpetas</h2>

        <form onSubmit={handleCreateFolder} className="mb-5 flex gap-2">
          <div className="flex-1">
            <TextInput
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Nombre de la carpeta..."
            />
          </div>
          <Button type="submit">Crear</Button>
        </form>

        <FolderGrid folders={folders} emptyMessage="Aún no hay carpetas." />
      </div>
    )
  }

  const folder = folders?.find((f) => f.id === folderId)

  return (
    <div className="p-6">
      <Link
        to="/folders"
        className="mb-3 inline-flex items-center gap-1 text-xs font-medium text-(--text-muted) transition-colors hover:text-(--accent)"
      >
        <ArrowLeft className="size-3.5" />
        Carpetas
      </Link>
      <div className="mb-4 flex items-center justify-between gap-4">
        <EditableTitle
          key={folderId}
          value={folder?.name ?? ""}
          onSave={(name) => renameFolder(folderId, name)}
          placeholder="Carpeta"
          className="flex-1 text-lg"
        />
        <div className="flex items-center gap-3">
          <ImportNotesButton folderId={folderId} />
          <Button
            variant="link-danger"
            onClick={() => setDeleteDialogOpen(true)}
          >
            Eliminar carpeta
          </Button>
        </div>
      </div>
      <SortedNoteGrid
        notes={notes}
        emptyMessage="Esta carpeta no tiene notas."
      />

      {deleteDialogOpen && folder && (
        <DeleteFolderDialog
          folderId={folderId}
          folderName={folder.name}
          onClose={() => setDeleteDialogOpen(false)}
          onDeleted={() => navigate("/folders")}
        />
      )}
    </div>
  )
}
