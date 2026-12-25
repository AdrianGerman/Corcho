import { useState, type FormEvent } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useLiveQuery } from "dexie-react-hooks"
import { db } from "../lib/db"
import { createTag, renameTag } from "../lib/notes"
import { useToast } from "../hooks/useToast"
import { SortedNoteGrid } from "../components/note/SortedNoteGrid"
import { DeleteTagDialog } from "../components/tag/DeleteTagDialog"
import { TagCard } from "../components/tag/TagCard"
import { Button } from "../components/ui/Button"
import { EditableTitle } from "../components/ui/EditableTitle"
import { TextInput } from "../components/ui/TextInput"
import type { Note } from "../types/note"

interface PendingTagDeletion {
  tagId: string
  redirectAfter: boolean
}

export function TagPage() {
  const { tagId } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const tags = useLiveQuery(() => db.tags.toArray(), [])
  const notes = useLiveQuery(
    () =>
      tagId
        ? db.notes.where("tagIds").equals(tagId).toArray()
        : Promise.resolve<Note[]>([]),
    [tagId],
  )

  const [newTagName, setNewTagName] = useState("")
  const [pendingDeletion, setPendingDeletion] =
    useState<PendingTagDeletion | null>(null)

  async function handleCreateTag(e: FormEvent) {
    e.preventDefault()
    if (!newTagName.trim()) return
    await createTag(newTagName)
    setNewTagName("")
    showToast("Tag creado")
  }

  const tagBeingDeleted = tags?.find((t) => t.id === pendingDeletion?.tagId)
  const deleteDialog = pendingDeletion && tagBeingDeleted && (
    <DeleteTagDialog
      tagId={tagBeingDeleted.id}
      tagName={tagBeingDeleted.name}
      onClose={() => setPendingDeletion(null)}
      onDeleted={
        pendingDeletion.redirectAfter ? () => navigate("/tags") : undefined
      }
    />
  )

  if (!tagId) {
    return (
      <div className="p-6">
        <h2 className="mb-3 text-lg font-semibold text-(--text)">Tags</h2>

        <form onSubmit={handleCreateTag} className="mb-5 flex gap-2">
          <div className="flex-1">
            <TextInput
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              placeholder="Nombre del tag..."
            />
          </div>
          <Button type="submit">Crear</Button>
        </form>

        <div className="flex flex-col gap-2">
          {tags?.map((tag) => (
            <TagCard
              key={tag.id}
              id={tag.id}
              name={tag.name}
              onDelete={() =>
                setPendingDeletion({ tagId: tag.id, redirectAfter: false })
              }
            />
          ))}
          {!tags?.length && (
            <p className="text-sm text-(--text-muted)">Aún no hay tags.</p>
          )}
        </div>

        {deleteDialog}
      </div>
    )
  }

  const tag = tags?.find((t) => t.id === tagId)

  return (
    <div className="p-6">
      <div className="mb-3 flex items-center justify-between gap-4">
        <EditableTitle
          key={tagId}
          value={tag?.name ?? ""}
          onSave={(name) => renameTag(tagId, name)}
          placeholder="Tag"
          className="flex-1 text-lg"
        />
        <Button
          variant="link-danger"
          onClick={() => setPendingDeletion({ tagId, redirectAfter: true })}
        >
          Eliminar tag
        </Button>
      </div>
      <SortedNoteGrid notes={notes} emptyMessage="No hay notas con este tag." />

      {deleteDialog}
    </div>
  )
}
