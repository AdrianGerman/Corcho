import { useCallback } from 'react'
import { useToast } from './useToast'

function describeError (error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`
  return String(error)
}

export function useActionRunner () {
  const { showToast } = useToast()

  return useCallback(
    async (action: () => Promise<void>, failureMessage: string) => {
      try {
        await action()
      } catch (error) {
        console.error(failureMessage, error)
        showToast(`${failureMessage}. ${describeError(error)}`, 'danger')
      }
    },
    [showToast],
  )
}