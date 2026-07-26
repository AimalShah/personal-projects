import { describe, it, expect } from 'vitest'
import { skillCategories } from './skills'

describe('skillCategories', () => {
  it('has exactly 4 categories', () => {
    expect(skillCategories).toHaveLength(4)
  })

  it('Languages category has the correct skills', () => {
    const languages = skillCategories.find(c => c.category === 'Languages')
    expect(languages).toBeDefined()
    expect(languages!.skills.map(s => s.name)).toEqual([
      'TypeScript', 'JavaScript', 'Java', 'Python', 'C', 'C++', 'Lua',
    ])
  })

  it('Frontend category has the correct skills', () => {
    const frontend = skillCategories.find(c => c.category === 'Frontend')
    expect(frontend).toBeDefined()
    expect(frontend!.skills.map(s => s.name)).toEqual([
      'React', 'Next.js', 'Astro', 'Tailwind', 'Framer Motion',
    ])
  })

  it('Backend category has the correct skills', () => {
    const backend = skillCategories.find(c => c.category === 'Backend')
    expect(backend).toBeDefined()
    expect(backend!.skills.map(s => s.name)).toEqual([
      'Express', 'Prisma', 'Drizzle', 'Postgres', 'BullMQ', 'Stripe',
    ])
  })

  it('Tools category has the correct skills', () => {
    const tools = skillCategories.find(c => c.category === 'Tools')
    expect(tools).toBeDefined()
    expect(tools!.skills.map(s => s.name)).toEqual([
      'Git', 'Docker', 'Neovim', 'Turborepo',
    ])
  })

  it('every skill has a non-empty name', () => {
    for (const category of skillCategories) {
      for (const skill of category.skills) {
        expect(typeof skill.name).toBe('string')
        expect(skill.name.length).toBeGreaterThan(0)
      }
    }
  })

  it('most skills have an icon reference', () => {
    const withIcon = skillCategories.flatMap(c => c.skills).filter(s => s.icon)
    expect(withIcon.length).toBeGreaterThan(18)
  })
})
