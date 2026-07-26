import { describe, it, expect } from 'vitest'
import { filterProjects } from './filter-projects'
import type { ProjectFrontmatter } from './types'

const projects: ProjectFrontmatter[] = [
  {
    title: 'BarterDash',
    slug: 'barterdash',
    status: 'complete',
    tags: ['React Native', 'TypeScript', 'Stripe'],
    description: 'Auction platform',
  },
  {
    title: 'Tower of Mordoria',
    slug: 'tower-of-mordoria',
    status: 'complete',
    tags: ['Java', 'libGDX'],
    description: 'Tower defense game',
  },
  {
    title: 'Floravelle',
    slug: 'floravelle',
    status: 'incomplete',
    tags: ['Astro', 'TypeScript', 'WooCommerce'],
    description: 'Perfume e-commerce',
  },
]

describe('filterProjects', () => {
  it('returns all projects with no filters', () => {
    expect(filterProjects(projects, {})).toHaveLength(3)
  })

  it('filters by text query matching title', () => {
    const result = filterProjects(projects, { query: 'barter' })
    expect(result).toHaveLength(1)
    expect(result[0].slug).toBe('barterdash')
  })

  it('filters by text query matching tags', () => {
    const results = filterProjects(projects, { query: 'TypeScript' })
    expect(results).toHaveLength(2)
  })

  it('filters by tag', () => {
    const results = filterProjects(projects, { activeTag: 'Java' })
    expect(results).toHaveLength(1)
    expect(results[0].slug).toBe('tower-of-mordoria')
  })

  it('combines text query and tag filter', () => {
    const results = filterProjects(projects, { query: 'TypeScript', activeTag: 'Astro' })
    expect(results).toHaveLength(1)
    expect(results[0].slug).toBe('floravelle')
  })

  it('filters by status', () => {
    const results = filterProjects(projects, { status: 'complete' })
    expect(results).toHaveLength(2)
  })

  it('is case insensitive', () => {
    expect(filterProjects(projects, { query: 'BARTER' })).toHaveLength(1)
    expect(filterProjects(projects, { activeTag: 'typescript' })).toHaveLength(2)
  })

  it('returns empty array when no matches', () => {
    expect(filterProjects(projects, { query: 'nonexistent' })).toHaveLength(0)
  })
})
