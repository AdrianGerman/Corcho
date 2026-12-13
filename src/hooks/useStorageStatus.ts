import { useCallback, useEffect, useState } from 'react'
import {
  readStorageInfo,
  requestPersistentStorage,
  type StorageInfo,
} from '../lib/persistentStorage'
import { useToast } from './useToast'

export function useStorageStatus () {
  const { showToast } = useToast()
  const [info, setInfo] = useState<StorageInfo | null>(null)

  useEffect(() => {
    let cancelled = false
    readStorageInfo().then((result) => {
      if (!cancelled) setInfo(result)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const requestProtection = useCallback(async () => {
    const protection = await requestPersistentStorage()
    setInfo(await readStorageInfo())

    if (protection === 'protected') {
      showToast('Tus datos ahora están protegidos')
    } else {
      showToast(
        'El navegador no concedió la protección. Instala Corcho como app o inténtalo más tarde.',
        'warning',
      )
    }
  }, [showToast])

  return { info, requestProtection }
}