export interface Callout {
  type: 'info' | 'warning' | 'tip'
  title: string
}

const calloutPattern = /^\[!([A-Za-z]+)\]/m

export function parseCallout(text: string): Callout | null {
  const match = text.match(calloutPattern)
  if (!match) return null

  const rawType = match[1].toUpperCase()
  const validTypes = ['INFO', 'WARNING', 'TIP']
  if (!validTypes.includes(rawType)) return null

  return { type: rawType.toLowerCase() as Callout['type'], title: rawType }
}
