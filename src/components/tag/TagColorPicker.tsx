import clsx from "clsx"
import { tagColorKeys, tagColors, type TagColorKey } from "../../lib/tagColors"

interface TagColorPickerProps {
  value: string | undefined
  onChange: (color: TagColorKey) => void
}

export function TagColorPicker({ value, onChange }: TagColorPickerProps) {
  return (
    <div role="radiogroup" aria-label="Color del tag" className="flex gap-2">
      {tagColorKeys.map((key) => {
        const { label, dot } = tagColors[key]
        const selected = key === value

        return (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={label}
            title={label}
            onClick={() => onChange(key)}
            className={clsx(
              "size-6 rounded-full transition-transform hover:scale-110 active:scale-95",
              dot,
              selected &&
                "ring-2 ring-(--text) ring-offset-2 ring-offset-(--surface)",
            )}
          />
        )
      })}
    </div>
  )
}
