import { useRef, type ChangeEvent } from "react"
import { Upload } from "lucide-react"
import { useImportMarkdown } from "../../hooks/useImportMarkdown"
import { Button } from "../ui/Button"

interface ImportNotesButtonProps {
  folderId?: string | null
}

export function ImportNotesButton({ folderId = null }: ImportNotesButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const { importFiles, importing } = useImportMarkdown(folderId)

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    e.target.value = ""
    importFiles(files)
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".md,.markdown,.txt,text/markdown,text/plain"
        className="hidden"
        onChange={handleChange}
      />
      <Button
        variant="secondary"
        className="flex items-center gap-1.5"
        disabled={importing}
        title="Importar archivos Markdown"
        onClick={() => inputRef.current?.click()}
      >
        <Upload className="size-4" />
        Importar
      </Button>
    </>
  )
}
