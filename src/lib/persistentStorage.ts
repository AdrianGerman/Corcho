export type StorageProtection = 'protected' | 'unprotected' | 'unsupported'

export interface StorageUsage {
  used: number
  quota: number
}

export interface StorageInfo {
  protection: StorageProtection
  usage: StorageUsage | null
}

async function readProtection (): Promise<StorageProtection> {
  if (!navigator.storage?.persisted) return 'unsupported'
  return (await navigator.storage.persisted()) ? 'protected' : 'unprotected'
}

async function readUsage (): Promise<StorageUsage | null> {
  if (!navigator.storage?.estimate) return null
  const { usage = 0, quota = 0 } = await navigator.storage.estimate()
  return { used: usage, quota }
}

export async function readStorageInfo (): Promise<StorageInfo> {
  const [protection, usage] = await Promise.all([
    readProtection(),
    readUsage(),
  ])
  return { protection, usage }
}

export async function requestPersistentStorage (): Promise<StorageProtection> {
  if (!navigator.storage?.persist) return 'unsupported'
  const granted = await navigator.storage.persist()
  return granted ? 'protected' : 'unprotected'
}