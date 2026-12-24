import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { duplicateNote } from '../lib/duplicateNote'
import { useActionRunner } from './useActionRunner'
import { useToast } from './useToast'

export function useDuplicateNote () {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const runAction = useActionRunner()

  return useCallback(
    (noteId: string) =>
      runAction(async () => {
        const copy = await duplicateNote(noteId)
        if (!copy) return
        showToast('Nota duplicada')
        navigate(`/note/${copy.id}`)
      }, 'No se pudo duplicar la nota'),
    [navigate, runAction, showToast],
  )
}