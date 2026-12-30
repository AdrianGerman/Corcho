interface TagColorStyle {
  label: string
  dot: string
  chip: string
  chipActive: string
}

export const tagColors = {
  red: {
    label: 'Rojo',
    dot: 'bg-red-500',
    chip: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300',
    chipActive: 'border-red-500 bg-red-500 text-white',
  },
  orange: {
    label: 'Naranja',
    dot: 'bg-orange-500',
    chip: 'bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
    chipActive: 'border-orange-500 bg-orange-500 text-white',
  },
  amber: {
    label: 'Ámbar',
    dot: 'bg-amber-500',
    chip: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    chipActive: 'border-amber-500 bg-amber-500 text-white',
  },
  green: {
    label: 'Verde',
    dot: 'bg-green-500',
    chip: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300',
    chipActive: 'border-green-500 bg-green-500 text-white',
  },
  teal: {
    label: 'Turquesa',
    dot: 'bg-teal-500',
    chip: 'bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300',
    chipActive: 'border-teal-500 bg-teal-500 text-white',
  },
  blue: {
    label: 'Azul',
    dot: 'bg-blue-500',
    chip: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
    chipActive: 'border-blue-500 bg-blue-500 text-white',
  },
  violet: {
    label: 'Violeta',
    dot: 'bg-violet-500',
    chip: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    chipActive: 'border-violet-500 bg-violet-500 text-white',
  },
  pink: {
    label: 'Rosa',
    dot: 'bg-pink-500',
    chip: 'bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300',
    chipActive: 'border-pink-500 bg-pink-500 text-white',
  },
} satisfies Record<string, TagColorStyle>

export type TagColorKey = keyof typeof tagColors

export const tagColorKeys = Object.keys(tagColors) as TagColorKey[]

const fallbackStyle: TagColorStyle = {
  label: 'Sin color',
  dot: 'bg-(--text-muted)',
  chip: 'bg-(--accent-soft) text-(--accent)',
  chipActive: 'border-(--accent) bg-(--accent) text-white',
}

export function getTagColorStyle (color: string | undefined): TagColorStyle {
  return color && color in tagColors
    ? tagColors[color as TagColorKey]
    : fallbackStyle
}

export function pickTagColor (existingTagCount: number): TagColorKey {
  return tagColorKeys[existingTagCount % tagColorKeys.length]
}