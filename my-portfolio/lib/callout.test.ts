import { describe, it, expect } from 'vitest'
import { parseCallout } from './callout'

describe('parseCallout', () => {
  it('returns null for a regular blockquote', () => {
    expect(parseCallout('This is a regular quote.')).toBeNull()
  })

  it('parses an info callout', () => {
    const result = parseCallout('[!INFO] This is information')
    expect(result).toEqual({ type: 'info', title: 'INFO' })
  })

  it('parses a warning callout', () => {
    const result = parseCallout('[!WARNING] Be careful')
    expect(result).toEqual({ type: 'warning', title: 'WARNING' })
  })

  it('parses a tip callout', () => {
    const result = parseCallout('[!TIP] Here is a tip')
    expect(result).toEqual({ type: 'tip', title: 'TIP' })
  })

  it('handles lowercase callout markers', () => {
    const result = parseCallout('[!info] lowercase info')
    expect(result).toEqual({ type: 'info', title: 'INFO' })
  })

  it('handles callout with no trailing text', () => {
    const result = parseCallout('[!warning]')
    expect(result).toEqual({ type: 'warning', title: 'WARNING' })
  })
})
