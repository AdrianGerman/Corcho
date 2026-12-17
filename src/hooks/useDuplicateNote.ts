import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { duplicateNote } from '../lib/duplicateNote'
import { useToast } from './useToast'

export function useDuplicateNote () {
  const navigate = useNavigate()
  const { showToast } = useToast()

  return useCallback(
    async (noteId: string) => {
      const copy = await duplicateNote(noteId)
      if (!copy) return
      showToast('Nota duplicada')
      navigate(`/note/${copy.id}`)
    },
    [navigate, showToast],
  )
}