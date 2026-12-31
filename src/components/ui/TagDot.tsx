import clsx from "clsx"
import { getTagColorStyle } from "../../lib/tagColors"

interface TagDotProps {
  color: string | undefined
  inverted?: boolean
}

export function TagDot({ color, inverted = false }: TagDotProps) {
  return (
    <span
      aria-hidden
      className={clsx(
        "inline-block size-2.5 shrink-0 rounded-full",
        inverted ? "bg-white" : getTagColorStyle(color).dot,
      )}
    />
  )
}
