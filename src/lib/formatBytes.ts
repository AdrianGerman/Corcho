const UNITS = ['B', 'KB', 'MB', 'GB', 'TB']

export function formatBytes (bytes: number): string {
  let value = bytes
  let unitIndex = 0
  while (value >= 1024 && unitIndex < UNITS.length - 1) {
    value /= 1024
    unitIndex++
  }
  const decimals = unitIndex === 0 || value >= 100 ? 0 : 1
  return `${value.toFixed(decimals)} ${UNITS[unitIndex]}`
}