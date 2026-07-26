import type { ProjectFrontmatter } from './types'

export interface FilterOptions {
  query?: string
  activeTag?: string
  status?: string
}

export function filterProjects(
  projects: ProjectFrontmatter[],
  options?: FilterOptions
): ProjectFrontmatter[] {
  const query = options?.query
  const activeTag = options?.activeTag
  const status = options?.status

  return projects.filter((project) => {
    if (status && project.status !== status) return false

    if (query) {
      const q = query.toLowerCase()
      const matchesTitle = project.title.toLowerCase().includes(q)
      const matchesTags = project.tags.some((tag) =>
        tag.toLowerCase().includes(q)
      )
      if (!matchesTitle && !matchesTags) return false
    }

    if (activeTag) {
      const matchesActiveTag = project.tags.some(
        (tag) => tag.toLowerCase() === activeTag.toLowerCase()
      )
      if (!matchesActiveTag) return false
    }

    return true
  })
}
