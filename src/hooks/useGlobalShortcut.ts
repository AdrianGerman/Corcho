import { useEffect } from 'react'
import { matchesShortcut, type Shortcut } from '../lib/shortcuts'

export function useGlobalShortcut (shortcut: Shortcut, onTrigger: () => void) {
  const { key, modifier } = shortcut

  useEffect(() => {
    function handleKeyDown (e: KeyboardEvent) {
      if (e.repeat || !matchesShortcut(e, { key, modifier })) return
      e.preventDefault()
      onTrigger()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [key, modifier, onTrigger])
}