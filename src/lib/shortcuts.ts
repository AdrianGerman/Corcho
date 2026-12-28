export type ShortcutModifier = 'ctrl' | 'alt'

export interface Shortcut {
  key: string
  modifier: ShortcutModifier
}

export const shortcuts = {
  search: { key: 'k', modifier: 'ctrl' },
  newNote: { key: 'n', modifier: 'alt' },
  toggleSidebar: { key: 's', modifier: 'alt' },
} satisfies Record<string, Shortcut>

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent)

const modifierLabels: Record<ShortcutModifier, string> = isMac
  ? { ctrl: '⌘', alt: '⌥' }
  : { ctrl: 'Ctrl', alt: 'Alt' }

export function formatShortcut ({ key, modifier }: Shortcut): string {
  const label = modifierLabels[modifier]
  return isMac ? `${label}${key.toUpperCase()}` : `${label}+${key.toUpperCase()}`
}

export function matchesShortcut (e: KeyboardEvent, { key, modifier }: Shortcut) {
  if (e.code !== `Key${key.toUpperCase()}` || e.shiftKey) return false

  return modifier === 'ctrl'
    ? (e.ctrlKey || e.metaKey) && !e.altKey
    : e.altKey && !e.ctrlKey && !e.metaKey
}