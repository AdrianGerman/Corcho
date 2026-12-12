import { useSyncExternalStore } from 'react'
import { installPromptStore } from '../lib/installPrompt'

export function useInstallApp () {
  const canInstall = useSyncExternalStore(
    installPromptStore.subscribe,
    installPromptStore.getSnapshot,
  )
  return { canInstall, install: installPromptStore.prompt }
}