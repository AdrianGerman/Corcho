import { useCallback, useState } from "react"
import { Tldraw, loadSnapshot, type Editor } from "tldraw"
import { getAssetUrlsByImport } from "@tldraw/assets/imports.vite"
import "tldraw/tldraw.css"
import type { CanvasNote } from "../../types/note"
import { registerCanvasEditor } from "../../lib/canvasEditorRegistry"
import { startCanvasAutosave } from "../../lib/canvasAutosave"
import { startCanvasThumbnailSync } from "../../lib/canvasThumbnailSync"
import { syncCanvasTheme } from "../../lib/canvasTheme"

const assetUrls = getAssetUrlsByImport()

interface CanvasEditorProps {
  note: CanvasNote
}

export function CanvasEditor({ note }: CanvasEditorProps) {
  const [initialContent] = useState(note.content)
  const [hadThumbnail] = useState(Boolean(note.thumbnail))
  const noteId = note.id

  const handleMount = useCallback(
    (editor: Editor) => {
      if ("document" in initialContent) {
        loadSnapshot(editor.store, initialContent)
        editor.clearHistory()
      }

      const unregisterEditor = registerCanvasEditor(noteId, editor)
      const stopThemeSync = syncCanvasTheme(editor)
      const stopAutosave = startCanvasAutosave(editor, noteId)
      const stopThumbnailSync = startCanvasThumbnailSync(
        editor,
        noteId,
        hadThumbnail,
      )

      return () => {
        unregisterEditor()
        stopThemeSync()
        stopAutosave()
        stopThumbnailSync()
      }
    },
    [initialContent, hadThumbnail, noteId],
  )

  return (
    <div className="absolute inset-0">
      <Tldraw assetUrls={assetUrls} onMount={handleMount} />
    </div>
  )
}
