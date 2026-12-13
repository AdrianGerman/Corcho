import { useEffect } from 'react'
import { requestPersistentStorage } from '../lib/persistentStorage'

export function useRequestPersistentStorage () {
  useEffect(() => {
    void requestPersistentStorage()
  }, [])
}