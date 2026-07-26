import { describe, it, expect } from 'vitest'
import path from 'path'
import { getAllProjects, getProjectBySlug } from './get-project-data'

const fixturesDir = path.join(process.cwd(), 'content', '__fixtures__')

describe('getAllProjects', () => {
  it('returns all projects from the specified directory', () => {
    const projects = getAllProjects(fixturesDir)
    expect(projects).toHaveLength(5)
  })

  it('filters featured projects when featured filter is active', () => {
    const projects = getAllProjects({ featured: true }, fixturesDir)
    expect(projects).toHaveLength(2)
    const slugs = projects.map(p => p.slug).sort()
    expect(slugs).toEqual(['project-c', 'project-d'])
  })

  it('filters projects by status when status filter is active', () => {
    const completeProjects = getAllProjects({ status: 'complete' }, fixturesDir)
    expect(completeProjects).toHaveLength(3)
    const completeSlugs = completeProjects.map(p => p.slug).sort()
    expect(completeSlugs).toEqual(['project-a', 'project-b', 'project-c'])

    const incompleteProjects = getAllProjects({ status: 'incomplete' }, fixturesDir)
    expect(incompleteProjects).toHaveLength(2)
    const incompleteSlugs = incompleteProjects.map(p => p.slug).sort()
    expect(incompleteSlugs).toEqual(['project-d', 'project-e'])
  })

  it('filters projects by both featured and status when both filters are active', () => {
    const projects = getAllProjects({ featured: true, status: 'complete' }, fixturesDir)
    expect(projects).toHaveLength(1)
    expect(projects[0].slug).toBe('project-c')

    const incompleteFeatured = getAllProjects({ featured: true, status: 'incomplete' }, fixturesDir)
    expect(incompleteFeatured).toHaveLength(1)
    expect(incompleteFeatured[0].slug).toBe('project-d')
  })

  it('returns projects with correct shape', () => {
    const projects = getAllProjects(fixturesDir)
    const projectA = projects.find(p => p.slug === 'project-a')
    expect(projectA).toBeDefined()
    expect(projectA?.title).toBe('Project Alpha')
    expect(projectA?.tags).toEqual(['React', 'TypeScript'])
    expect(projectA?.description).toBe('A test project with TypeScript and React.')
    expect(projectA?.repository).toBe('https://github.com/test/project-a')
    expect(projectA?.liveUrl).toBe('https://project-a.vercel.app')
  })

  it('returns projects with optional fields omitted correctly', () => {
    const projects = getAllProjects(fixturesDir)
    const projectB = projects.find(p => p.slug === 'project-b')
    expect(projectB).toBeDefined()
    expect(projectB?.title).toBe('Project Beta')
    expect(projectB?.tags).toEqual(['Python', 'OpenCV'])
    expect(projectB?.repository).toBeUndefined()
    expect(projectB?.liveUrl).toBeUndefined()
  })

  it('each project has a slug', () => {
    const projects = getAllProjects(fixturesDir)
    for (const project of projects) {
      expect(project.slug).toBeDefined()
      expect(typeof project.slug).toBe('string')
    }
  })
})

describe('getProjectBySlug', () => {
  it('returns the correct project for a valid slug', () => {
    const result = getProjectBySlug('project-a', fixturesDir)
    expect(result.frontmatter.title).toBe('Project Alpha')
    expect(result.content).toContain('## Overview')
    expect(result.content).toContain('unit testing')
  })

  it('returns the full MDX content body', () => {
    const result = getProjectBySlug('project-a', fixturesDir)
    expect(result.content).toBeTruthy()
    expect(result.content.length).toBeGreaterThan(0)
  })

  it('throws for a nonexistent slug', () => {
    expect(() => getProjectBySlug('nonexistent', fixturesDir)).toThrow(
      'Project not found: nonexistent'
    )
  })
})
