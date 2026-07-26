export interface SkillCategory {
  category: string
  skills: Skill[]
}

export interface Skill {
  name: string
  icon?: string
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'Lua', icon: 'lua' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Astro', icon: 'astro' },
      { name: 'Tailwind', icon: 'tailwindcss' },
      { name: 'Framer Motion', icon: 'framer' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Express', icon: 'expressjs' },
      { name: 'Prisma', icon: 'prisma' },
      { name: 'Drizzle', icon: 'drizzle' },
      { name: 'Postgres', icon: 'postgresql' },
      { name: 'BullMQ' },
      { name: 'Stripe', icon: 'stripe' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Neovim', icon: 'neovim' },
      { name: 'Turborepo', icon: 'turborepo' },
    ],
  },
]
