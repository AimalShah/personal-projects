# Portfolio Context

## Purpose
Attract freelance clients and internship recruiters.

## Content Pillars
- **Case Studies** — detailed project write-ups in MDX, accessible via featured cards on homepage
- **Skills** — section on homepage (tech stack badges / list)
- **Education** — timeline animation on homepage
- **Resume (PDF)** — direct download, linked in nav bar

## Pages

| Route | Content |
|-------|---------|
| `/` | Profile → Hero → Featured Projects → Skills → Education Timeline → Learning → GitHub Chart → Footer |
| `/projects` | Two-tab layout: Complete + Graveyard, search bar, tag filter pills |
| `/projects/[slug]` | Case study page (MDX via `next-mdx-remote` + `@tailwindcss/typography`) |
| (external PDF) | Resume download |

## Navigation
- Visible on all pages
- **Dock** — pill-shaped bar fixed at top center, always showing [profile image, name, hamburger]
- Expanded via hamburger → turns into X, pill expands downward with 2×2 link grid:
  - Row 1: Home / Projects
  - Row 2: Resume / Contact (mailto)
- Links styled like skill badges (pill, border, bg, backdrop-blur) but bigger
- Clicking a link or X collapses the dock

## Featured Projects
The 5 existing MDX projects (barterdash, floravelle, mgat, tetrastudio, tower-of-mordoria). Marked with `featured` tag in frontmatter.

## Project Sources
- Case studies live in Obsidian vault at `../case-studies/`
- Converted to MDX within `content/projects/`
- `status: complete` → all-projects page
- `status: incomplete` → graveyard (amber badge)
- `tags` include `featured` for featured projects

## Skills
Homepage section with categorized tech stack badges:
- Languages: TypeScript, JavaScript, Java, Python, C, C++, Lua
- Frontend: React, Next.js, Astro, Tailwind, Framer Motion
- Backend: Express, Prisma, Drizzle, Postgres, BullMQ, Stripe
- Tools: Git, Docker, Neovim, Turborepo

## Education
Homepage section with vertical timeline animation.
Data points: degree, institution, year range, grade.

## What I'm Learning
Homepage section after Education timeline. Sentence format ("Currently diving into...").

## GitHub Contribution Chart
Homepage section below Learning. Shows contribution graph from GitHub.

## Footer
Minimal site footer: copyright, back-to-top.

## Styling Direction
- Minimal, cool, dark theme (`bg-[#111010]`)
- Consistent spacing between sections
- White primary headings
- Case study pages: Obsidian reading-mode aesthetic with centered single-column layout
- Code blocks: One Dark syntax theme
- All-projects page: search/filter bar with compact card grid; status badges (complete green, graveyard amber)
