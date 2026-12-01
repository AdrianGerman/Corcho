import type { Editor } from 'tldraw'

export async function renderCanvasPng (editor: Editor): Promise<Blob | null> {
  const shapeIds = editor.getCurrentPageShapeIds()
  if (shapeIds.size === 0) return null

  const { blob } = await editor.toImage([...shapeIds], {
    format: 'png',
    background: true,
  })

  return blob
}