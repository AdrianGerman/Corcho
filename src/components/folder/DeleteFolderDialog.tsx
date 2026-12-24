import { useLiveQuery } from "dexie-react-hooks"
import { db } from "../../lib/db"
import { deleteFolder } from "../../lib/notes"
import { deleteFolderWithNotes } from "../../lib/collectionDeletion"
import { useActionRunner } from "../../hooks/useActionRunner"
import { useToast } from "../../hooks/useToast"
import { ChoiceDialog } from "../ui/ChoiceDialog"

interface DeleteFolderDialogProps {
  folderId: string
  folderName: string
  onClose: () => void
  onDeleted?: () => void
}

export function DeleteFolderDialog({
  folderId,
  folderName,
  onClose,
  onDeleted,
}: DeleteFolderDialogProps) {
  const { showToast } = useToast()
  const runAction = useActionRunner()
  const noteCount = useLiveQuery(
    () => db.notes.where("folderId").equals(folderId).count(),
    [folderId],
  )

  if (noteCount === undefined) return null

  async function finish(action: () => Promise<void>) {
    await runAction(action, "No se pudo eliminar la carpeta")
    onClose()
    onDeleted?.()
  }

  async function keepNotes() {
    await deleteFolder(folderId)
    showToast("Carpeta eliminada", "danger")
  }

  async function trashNotes() {
    const undo = await deleteFolderWithNotes(folderId)
    showToast("Carpeta y notas movidas a la papelera", "danger", {
      label: "Deshacer",
      onClick: async () => {
        await undo()
        showToast("Carpeta restaurada")
      },
    })
  }

  const title = `Eliminar «${folderName}»`

  if (noteCount === 0) {
    return (
      <ChoiceDialog
        title={title}
        description="La carpeta está vacía."
        choices={[
          {
            label: "Eliminar carpeta",
            variant: "danger",
            onSelect: () => finish(keepNotes),
          },
        ]}
        onCancel={onClose}
      />
    )
  }

  const noun = noteCount === 1 ? "nota" : "notas"

  return (
    <ChoiceDialog
      title={title}
      description={`Tiene ${noteCount} ${noun}. ¿Qué hacemos con ${noteCount === 1 ? "ella" : "ellas"}?`}
      choices={[
        {
          label: `Conservar ${noun} sin carpeta`,
          onSelect: () => finish(keepNotes),
        },
        {
          label: `Mandar ${noun} a la papelera`,
          variant: "danger",
          onSelect: () => finish(trashNotes),
        },
      ]}
      onCancel={onClose}
    />
  )
}
