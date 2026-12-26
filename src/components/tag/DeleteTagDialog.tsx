import { useLiveQuery } from "dexie-react-hooks"
import { db } from "../../lib/db"
import { deleteTag } from "../../lib/notes"
import { deleteTagWithNotes } from "../../lib/collectionDeletion"
import { useActionRunner } from "../../hooks/useActionRunner"
import { useToast } from "../../hooks/useToast"
import { ChoiceDialog } from "../ui/ChoiceDialog"

interface DeleteTagDialogProps {
  tagId: string
  tagName: string
  onClose: () => void
  onDeleted?: () => void
}

export function DeleteTagDialog({
  tagId,
  tagName,
  onClose,
  onDeleted,
}: DeleteTagDialogProps) {
  const { showToast } = useToast()
  const runAction = useActionRunner()
  const noteCount = useLiveQuery(
    () => db.notes.where("tagIds").equals(tagId).count(),
    [tagId],
  )

  if (noteCount === undefined) return null

  async function finish(action: () => Promise<void>) {
    await runAction(action, "No se pudo eliminar el tag")
    onClose()
    onDeleted?.()
  }

  async function removeTagOnly() {
    await deleteTag(tagId)
    showToast("Tag eliminado", "danger")
  }

  async function trashNotes() {
    const undo = await deleteTagWithNotes(tagId)
    showToast("Tag y notas movidas a la papelera", "danger", {
      label: "Deshacer",
      onClick: async () => {
        await undo()
        showToast("Tag restaurado")
      },
    })
  }

  const title = `Eliminar el tag «${tagName}»`

  if (noteCount === 0) {
    return (
      <ChoiceDialog
        title={title}
        description="Ninguna nota usa este tag."
        choices={[
          {
            label: "Eliminar tag",
            variant: "danger",
            onSelect: () => finish(removeTagOnly),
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
      description={`Lo tienen ${noteCount} ${noun}. Si las mandas a la papelera, también se van las que tengan otros tags.`}
      choices={[
        {
          label: `Solo quitar el tag de ${noteCount === 1 ? "la nota" : "las notas"}`,
          onSelect: () => finish(removeTagOnly),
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
