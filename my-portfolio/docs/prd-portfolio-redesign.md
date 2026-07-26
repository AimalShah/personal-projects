# PRD: Portfolio Redesign

## Problem Statement

The portfolio website has several issues: sparse content with too few sections, inconsistent page spacing and styling, a slow MDX parser with broken table/image rendering, a case study page that doesn't match the desired Obsidian aesthetic, and no way to browse the full project catalog (including graveyard/incomplete projects).

## Solution

A redesigned portfolio with a floating mac-style navigation bar, restructured homepage (hero → featured projects → skills → education timeline), an Obsidian-themed case study page with One Dark code blocks, a browsable all-projects page with search/filter and status badges, and a converted project catalog sourced from the Obsidian vault at `../case-studies/`.

## User Stories

1. As a freelance client, I want to see featured projects immediately below the hero, so that I can quickly assess the quality of work without scrolling far.
2. As an internship recruiter, I want to view the full project catalog with filtering, so that I can find relevant projects by tech stack or status.
3. As a visitor, I want a floating navigation bar accessible on every page, so that I can navigate between Home, Projects, and Resume without scrolling up.
4. As a visitor, I want a hamburger menu with a smooth dropdown animation, so that the navigation feels polished and modern.
5. As a visitor, I want the profile image to act as a logo on non-homepage pages, so that I can easily identify whose site I'm on.
6. As a freelance client, I want to see a categorized skills section on the homepage, so that I can quickly determine if the developer's tech stack matches my project needs.
7. As an internship recruiter, I want to see an animated education timeline on the homepage, so that I can evaluate the developer's academic background at a glance.
8. As a visitor, I want case study pages to look like Obsidian reading mode — clean, centered, minimal — so that reading project write-ups feels like reading well-formatted notes.
9. As a visitor, I want code blocks on case study pages to use One Dark syntax highlighting, so that code samples are readable and visually appealing.
10. As a visitor, I want tables on case study pages to render with dark theme styling, so that they match the site aesthetic rather than default browser chrome (the "mac UI" issue).
11. As a visitor, I want images in case study pages to render correctly with proper styling, so that screenshots and diagrams enhance the content rather than breaking the layout.
12. As a visitor, I want the all-projects page to have a search/filter bar, so that I can quickly narrow down projects by name or tech stack.
13. As a visitor, I want status badges on the all-projects page (green for complete, amber for graveyard), so that I can immediately distinguish finished work from abandoned projects.
14. As a visitor, I want the homepage and case study pages to have consistent max-width and spacing, so that the site feels cohesive rather than uneven.
15. As a developer, I want the MDX compilation to be performant, so that the site builds quickly and pages load without delay.
16. As a developer, I want all projects from the Obsidian vault to be automatically converted into MDX files in the content directory, so that the portfolio stays in sync with the case study archive.
17. As a developer, I want projects to be marked as featured via a `featured` tag in frontmatter, so that the homepage and all-projects page can filter by this distinction.
18. As a visitor, I want a "View all projects" link under the featured grid on the homepage, so that I can easily navigate to the full catalog.
19. As a visitor, I want to download a PDF resume via a link in the nav bar, so that I can access the document from any page.
20. As a visitor, I want a custom 404 page that matches the site's dark aesthetic, so that broken links don't feel jarring.

## Implementation Decisions

### Modules to Build / Modify

| Module | Action | Description |
|--------|--------|-------------|
| **NavBar** | New | Floating nav bar component. Homepage: hamburger trigger only. Other pages: profile image + hamburger. Click hamburger → smooth dropdown with Home, Projects, Resume (PDF). |
| **Layout** | Modify | Root layout wraps children with NavBar. Consistent body max-width and centering. |
| **Homepage** | Modify | Reorder sections: Profile → Hero → Featured Projects → Skills → Education Timeline. Apply consistent spacing (`max-w-[720px]`). White primary headings everywhere. |
| **SkillsSection** | New | Categorized tech stack badges table/grid with section headings (Languages, Frontend, Backend, Tools). |
| **EducationTimeline** | New | Vertical timeline component. Accepts array of `{ degree, institution, yearRange, grade }`. CSS animation on scroll or mount. |
| **CaseStudyPage** | Rewrite | Centered single-column layout (Obsidian reading mode). Replace `next-mdx-remote` if performance is insufficient. Component overrides for: headings, tables (dark theme, clean borders), callout blocks, image handling, code blocks (One Dark theme), blockquotes, task lists. |
| **AllProjectsPage** | New | Search/filter bar at top. Compact card grid below. Each card: title, description (line-clamped), tags as pills, status badge (green `complete`, amber `incomplete`). Filter by text search and tag click. |
| **ProjectCard** | Modify | Add optional `compact` variant for all-projects page. Accept status for badge display. |
| **Data Layer** | Modify | `getAllProjects()` gains optional filters: `{ featured?: boolean, status?: string }`. Slugs derived from filename. |
| **Obsidian→MDX Converter** | New script | Reads `../case-studies/complete/` and `../case-studies/incomplete/` READMEs. Normalizes frontmatter fields. Preserves markdown body. Writes to `content/projects/` with matching `description` extracted from first paragraph. |
| **Content Pipeline** | New | One-time conversion of existing Obsidian vault into MDX files. Each project gets: `title`, `status`, `tags` (including `featured` for the 5 existing projects), `description`, `repository?`, `liveUrl?`. |

### Data Schema (Frontmatter)

```typescript
interface ProjectFrontmatter {
  title: string
  status: 'complete' | 'incomplete'
  tags: string[]
  description: string
  repository?: string
  liveUrl?: string
  slug: string
}
```

Featured projects are identified by a `featured` entry in the `tags` array.

### MDX Approach

Evaluate `next-mdx-remote` vs. alternative approaches (e.g., pre-compiling MDX at build time, or using a lighter parser) if compile speed remains an issue. Component overrides will handle all Obsidian-specific rendering.

### Project Sources

- Obsidian vault at `../case-studies/complete/{ProjectName}/README.md`
- Obsidian vault at `../case-studies/incomplete/{ProjectName}/README.md`
- Converted to MDX within `content/projects/`

## Testing Decisions

### Testing Philosophy

Test external behavior, not implementation details. A good test verifies that a given input produces the expected output, without asserting internal state or calling private methods.

### Modules to Test

| Module | Test Approach | Prior Art |
|--------|---------------|-----------|
| **Data Layer** | Unit tests: `getAllProjects()` with fixtures, `getProjectBySlug()` with specific slug, filtering by featured/status | `lib/get-project-data.test.ts` — already tests data layer with fixture MDX files |
| **Obsidian→MDX Converter** | Unit tests: feed a sample README with known frontmatter, verify output MDX frontmatter fields are correct. Test incomplete projects get `status: incomplete` | Similar to existing data layer tests pattern |
| **Search/Filter Logic** | Unit tests: given an array of projects, verify filtering by text query and by tag returns correct subset. No DOM required. | No prior art — new module, extractable as pure function |
| **Education Timeline Data** | Unit test: given education data array, verify component renders correct number of items. Minimal — snapshot or count assertion. | No prior art — simple presentational test |

### What Not to Test

- Nav bar animations (CSS transitions)
- Styling details (Tailwind classes)
- Component hover states
- MDX rendering internals (trust the library)

## Out of Scope

- Blog / articles section
- Contact form (social links in hero suffice for now)
- Dark/light mode toggle
- Analytics or tracking
- Storybook or visual regression tests
- CI/CD pipeline setup
- Real project screenshots (cards remain image-free for now)

## Further Notes

- The export/PDF file path for resume is referenced in the nav bar but not yet present in the repo — a PDF file should be placed at `public/resume.pdf` or similar.
- Education data points (degree, institution, year range, grade) need to be authored — no source file exists yet.
- The `../case-studies/` directory is an Obsidian vault. Any Obsidian-specific markdown syntax (e.g., `[[wikilinks]]`) in READMEs will need to be stripped or converted during the MDX conversion step.
- Metadata title and description in `layout.tsx` should be updated from the default `"Create Next App"` to something portfolio-appropriate.
