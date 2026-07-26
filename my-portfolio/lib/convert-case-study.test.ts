import { describe, it, expect } from 'vitest'
import { convertCaseStudy } from './convert-case-study'
import matter from 'gray-matter'

describe('convertCaseStudy', () => {
  it('correctly extracts title, status, and tags from frontmatter', () => {
    const input = `---
title: "My Awesome Game"
status: complete
tags:
  - game
  - java
---
# my-game-h1

This is the description.
`
    const output = convertCaseStudy(input, 'my-game-folder', false, 'complete')
    const { data } = matter(output)
    expect(data.title).toBe('My Awesome Game')
    expect(data.status).toBe('complete')
    expect(data.tags).toEqual(['game', 'java'])
  })

  it('uses H1 heading if title is missing in frontmatter', () => {
    const input = `---
status: complete
tags:
  - game
---
# Real Game Title

This is the description.
`
    const output = convertCaseStudy(input, 'my-game-folder', false, 'complete')
    const { data } = matter(output)
    expect(data.title).toBe('Real Game Title')
  })

  it('uses folder name if title and H1 are missing', () => {
    const input = `---
status: complete
---
This is the description.
`
    const output = convertCaseStudy(input, 'my-game-folder', false, 'complete')
    const { data } = matter(output)
    expect(data.title).toBe('my-game-folder')
  })

  it('uses default status if status is missing in frontmatter', () => {
    const input = `---
title: "Test"
---
`
    const output = convertCaseStudy(input, 'test-folder', false, 'incomplete')
    const { data } = matter(output)
    expect(data.status).toBe('incomplete')
  })

  it('adds featured tag if isFeatured is true', () => {
    const input = `---
title: "Test"
tags:
  - react
---
`
    const output = convertCaseStudy(input, 'test-folder', true, 'complete')
    const { data } = matter(output)
    expect(data.tags).toEqual(['react', 'featured'])
  })

  it('extracts repository and liveUrl from the body text', () => {
    const input = `---
title: "Test"
---
**Repository:** [https://github.com/user/repo](https://github.com/user/repo)
**Live Site:** https://mysite.com

## Overview
This is a description.
`
    const output = convertCaseStudy(input, 'test-folder', false, 'complete')
    const { data } = matter(output)
    expect(data.repository).toBe('https://github.com/user/repo')
    expect(data.liveUrl).toBe('https://mysite.com')
  })

  it('extracts description from the first content paragraph', () => {
    const input = `---
title: "Test"
---
# Test Heading

**Status:** ✅ Complete
**Repository:** https://github.com/user/repo
---

## Overview

This is the first real paragraph describing the project. It has [a link](https://test.com) and some **bold** text.

This is the second paragraph.
`
    const output = convertCaseStudy(input, 'test-folder', false, 'complete')
    const { data } = matter(output)
    expect(data.description).toBe('This is the first real paragraph describing the project. It has a link and some bold text.')
  })

  it('strips Obsidian wikilinks from body content', () => {
    const input = `---
title: "Test"
---
Refer to [[Some page]] and also [[Other page|my alias]].
`
    const output = convertCaseStudy(input, 'test-folder', false, 'complete')
    const { content } = matter(output)
    expect(content.trim()).toBe('Refer to Some page and also my alias.')
  })
})
