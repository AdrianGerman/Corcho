import { useEffect } from "react"
import { Button } from "./Button"

interface Choice {
  label: string
  variant?: "secondary" | "danger"
  onSelect: () => void
}

interface ChoiceDialogProps {
  title: string
  description: string
  choices: Choice[]
  onCancel: () => void
}

export function ChoiceDialog({
  title,
  description,
  choices,
  onCancel,
}: ChoiceDialogProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onCancel])

  return (
    <div
      onClick={onCancel}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
    >
      <div
        role="alertdialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="animate-zoom-in w-full max-w-md rounded-2xl border border-(--border) bg-(--surface-raised) p-5 shadow-(--shadow-raised)"
      >
        <h2 className="mb-1 text-lg font-semibold text-(--text)">{title}</h2>
        <p className="mb-5 text-sm text-(--text-muted)">{description}</p>

        <div className="flex flex-col gap-2">
          {choices.map((choice) => (
            <Button
              key={choice.label}
              variant={choice.variant ?? "secondary"}
              onClick={choice.onSelect}
            >
              {choice.label}
            </Button>
          ))}
          <Button variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        </div>
      </div>
    </div>
  )
}
