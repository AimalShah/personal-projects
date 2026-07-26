import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { ProjectFrontmatter } from './types'

export interface ProjectWithContent {
  frontmatter: ProjectFrontmatter
  content: string
}

const projectsDirectory = path.join(process.cwd(), 'content', 'projects')

export interface ProjectFilters {
  featured?: boolean
  status?: string
}

export function getAllProjects(
  filtersOrDir?: ProjectFilters | string,
  dir?: string
): ProjectFrontmatter[] {
  let filters: ProjectFilters = {}
  let targetDir = projectsDirectory

  if (typeof filtersOrDir === 'string') {
    targetDir = filtersOrDir
  } else if (filtersOrDir && typeof filtersOrDir === 'object') {
    filters = filtersOrDir
    targetDir = dir ?? projectsDirectory
  } else if (dir) {
    targetDir = dir
  }

  const fileNames = fs.readdirSync(targetDir).filter(fn => fn.endsWith('.mdx'))

  const projects = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '')
    const fullPath = path.join(targetDir, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    return {
      ...(data as Omit<ProjectFrontmatter, 'slug'>),
      slug,
    }
  })

  return projects.filter((project) => {
    if (filters.featured !== undefined) {
      const isFeatured = project.tags?.includes('featured') ?? false
      if (isFeatured !== filters.featured) {
        return false
      }
    }
    if (filters.status !== undefined) {
      if (project.status !== filters.status) {
        return false
      }
    }
    return true
  })
}

export function getProjectBySlug(slug: string, dir?: string): ProjectWithContent {
  const targetDir = dir ?? projectsDirectory
  const fullPath = path.join(targetDir, `${slug}.mdx`)

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Project not found: ${slug}`)
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    frontmatter: {
      ...(data as Omit<ProjectFrontmatter, 'slug'>),
      slug,
    },
    content,
  }
}
