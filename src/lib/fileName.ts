const MAX_FILE_NAME_LENGTH = 100

export function toFileName (name: string, fallback = 'nota') {
  const cleaned = name
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_FILE_NAME_LENGTH)
    .replace(/[. ]+$/, '')

  return cleaned || fallback
}