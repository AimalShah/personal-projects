import matter from 'gray-matter'

export function convertCaseStudy(
  fileContent: string,
  folderName: string,
  isFeatured: boolean,
  defaultStatus: 'complete' | 'incomplete'
): string {
  const { data, content } = matter(fileContent)

  // 1. Strip Obsidian-specific wikilinks: [[Page Name]] or [[Page Name|Alias]]
  const cleanedBody = content.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (match, p1, p2) => {
    return p2 || p1
  })

  // 2. Extract repository URL and liveUrl from the body
  let repository: string | undefined = undefined
  let liveUrl: string | undefined = undefined

  const repoMatch = cleanedBody.match(/\*\*Repository:\*\*\s*(?:\[([^\]]+)\]\(([^)]+)\)|([^\s\n]+))/i)
  if (repoMatch) {
    repository = repoMatch[2] || repoMatch[3]
  }

  const liveMatch = cleanedBody.match(/\*\*(?:Live Site|Live URL):\*\*\s*(?:\[([^\]]+)\]\(([^)]+)\)|([^\s\n]+))/i)
  if (liveMatch) {
    liveUrl = liveMatch[2] || liveMatch[3]
  }

  // 3. Extract title
  let title = data.title
  if (!title || typeof title !== 'string' || title.trim() === '') {
    const h1Match = cleanedBody.match(/^#\s+(.+)$/m)
    if (h1Match) {
      title = h1Match[1].trim()
    } else {
      title = folderName
    }
  }

  // 4. Extract status
  const status = data.status || defaultStatus

  // 5. Extract and normalize tags
  let tags: string[] = []
  if (Array.isArray(data.tags)) {
    tags = data.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
  }
  if (isFeatured && !tags.includes('featured')) {
    tags.push('featured')
  }

  // 6. Extract description from first paragraph of the body
  let description = ''
  const blocks = cleanedBody.split(/\r?\n\r?\n/)
  for (const block of blocks) {
    const trimmed = block.trim()
    if (!trimmed) continue
    if (trimmed.startsWith('#')) continue // skip headings
    if (trimmed.startsWith('---')) continue // skip HRs
    if (/^\*\*Status:\*\*/i.test(trimmed)) continue
    if (/^\*\*Repository:\*\*/i.test(trimmed)) continue
    if (/^\*\*(?:Live Site|Live URL):\*\*/i.test(trimmed)) continue

    // Found the first paragraph! Clean its markdown formatting
    const cleanText = trimmed
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // strip links
      .replace(/\*\*([^*]+)\*\*/g, '$1')       // strip bold
      .replace(/\*([^*]+)\*/g, '$1')           // strip italic
      .replace(/__([^_]+)__/g, '$1')           // strip bold alternate
      .replace(/_([^_]+)_/g, '$1')             // strip italic alternate
      .replace(/`([^`]+)`/g, '$1')             // strip code
      .replace(/\s+/g, ' ')                    // normalize whitespace

    description = cleanText.trim()
    break
  }

  // 7. Reconstruct the YAML Frontmatter and output
  const outputData: Record<string, string | string[] | undefined> = {
    title,
    status,
    tags,
    description,
  }

  if (repository) {
    outputData.repository = repository
  }
  if (liveUrl) {
    outputData.liveUrl = liveUrl
  }

  return matter.stringify(cleanedBody, outputData)
}
