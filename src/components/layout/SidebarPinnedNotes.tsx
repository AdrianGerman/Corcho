import { usePinnedNotes } from "../../hooks/usePinnedNotes"
import { noteTypeMeta } from "../../lib/noteTypeMeta"
import { SidebarLink } from "./SidebarLink"

export function SidebarPinnedNotes({ collapsed }: { collapsed: boolean }) {
  const pinnedNotes = usePinnedNotes()

  if (pinnedNotes.length === 0) return null

  return (
    <section className="mt-3 flex min-h-0 flex-col gap-1 overflow-y-auto border-t border-(--border) pt-3">
      {!collapsed && (
        <h3 className="px-3 pb-1 text-xs font-semibold tracking-wide text-(--text-muted) uppercase">
          Fijadas
        </h3>
      )}
      {pinnedNotes.map((note) => (
        <SidebarLink
          key={note.id}
          to={`/note/${note.id}`}
          label={note.name}
          icon={noteTypeMeta[note.type].icon}
          collapsed={collapsed}
        />
      ))}
    </section>
  )
}
