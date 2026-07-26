import type { ProjectFrontmatter } from '@/lib/types'

export const projects: ProjectFrontmatter[] = [
  {
    title: "BarterDash",
    status: "complete",
    tags: ["React Native", "TypeScript", "Express", "Drizzle", "Stripe"],
    description:
      "Full-stack live auction platform — Turborepo monorepo with React Native mobile app, Express.js API, real-time bidding, BullMQ job queues, and Stripe payments.",
    repository: "https://github.com/AimalShah/BarterDash",
    slug: "barterdash",
    imageUrl: "/project_images/barterdash.png",
  },
  {
    title: "Tower of Mordoria",
    status: "complete",
    tags: ["Java", "libGDX", "Game Development"],
    description:
      "A 2D tower defense game built with libGDX featuring animated enemy sprites, smooth movement, and cross-platform support.",
    repository: "https://github.com/AimalShah/tower-of-mordoria",
    slug: "tower-of-mordoria",
    imageUrl: "/project_images/tower-of-mordoria.png",
  },
  {
    title: "Floravelle",
    status: "complete",
    tags: ["Astro", "TypeScript", "GSAP", "WooCommerce"],
    description:
      "Perfume e-commerce site with Astro SSR, GSAP + Lenis scroll animations, nanostores cart state, Swiper carousels, and headless WooCommerce integration.",
    repository: "https://github.com/AimalShah/floravelle",
    liveUrl:
      "https://floravelle-az00blfz6-aimalshahs-projects.vercel.app",
    slug: "floravelle",
    imageUrl: "/project_images/floravelle.png",
  },
  {
    title: "MGA Trading (mgat)",
    status: "complete",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    description:
      "Corporate website for MGA Trading, an electrical components supplier with 1,500+ products, built with Next.js 15 App Router, MDX blog engine, and advanced SEO.",
    repository: "https://github.com/AimalShah/mgat",
    liveUrl:
      "https://mgat-83tanbxm3-aimalshahs-projects.vercel.app",
    slug: "mgat",
    imageUrl: "/project_images/mgate.png",
  },
  {
    title: "Tetra Studio",
    status: "complete",
    tags: ["React", "Tailwind", "Framer Motion", "React Router"],
    description:
      "Design agency portfolio website with smooth Framer Motion animations, responsive layouts, portfolio showcase, and service offerings.",
    repository: "https://github.com/AimalShah/tetrastudio",
    liveUrl:
      "https://tetrastudio-ktcauvmnh-aimalshahs-projects.vercel.app",
    slug: "tetrastudio",
    imageUrl: "/project_images/tetrastudio.png",
  },
]
