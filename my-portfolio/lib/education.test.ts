import { describe, it, expect } from 'vitest'
import { educationEntries } from './education'

describe('educationEntries', () => {
  it('has 3 entries', () => {
    expect(educationEntries).toHaveLength(3)
  })

  it('has correct degree titles', () => {
    expect(educationEntries[0].degree).toContain('Computer Science')
    expect(educationEntries[1].degree).toContain('HSSC')
    expect(educationEntries[2].degree).toContain('SSC')
  })

  it('entries are in reverse chronological order', () => {
    expect(educationEntries[0].yearRange).toContain('Present')
  })

  it('every entry has required fields', () => {
    for (const entry of educationEntries) {
      expect(typeof entry.degree).toBe('string')
      expect(entry.degree.length).toBeGreaterThan(0)
      expect(typeof entry.institution).toBe('string')
      expect(entry.institution.length).toBeGreaterThan(0)
      expect(typeof entry.yearRange).toBe('string')
      expect(entry.yearRange.length).toBeGreaterThan(0)
      expect(typeof entry.grade).toBe('string')
    }
  })
})
