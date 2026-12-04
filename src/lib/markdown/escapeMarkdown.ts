const MARKDOWN_SPECIALS = /([\\`*_[\]])/g
const ESCAPED_MARKDOWN_SPECIALS = /\\([\\`*_[\]])/g

export function escapeMarkdown (text: string) {
  return text.replace(MARKDOWN_SPECIALS, '\\$1')
}

export function unescapeMarkdown (text: string) {
  return text.replace(ESCAPED_MARKDOWN_SPECIALS, '$1')
}