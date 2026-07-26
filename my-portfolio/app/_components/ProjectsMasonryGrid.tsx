"use client"

import Masonry from "react-masonry-css"
import ProjectCard from "./ProjectCard"
import type { ProjectFrontmatter } from "@/lib/types"

const breakpointColumns = {
  default: 2,
  640: 1,
}

interface ProjectsMasonryGridProps {
  projects: ProjectFrontmatter[]
}

export default function ProjectsMasonryGrid({
  projects,
}: ProjectsMasonryGridProps) {
  return (
    <section className="w-full max-w-[720px] mx-auto mt-16 px-5 lg:px-0">
      <h2 className="text-xl font-bold text-white mb-6">Featured Projects</h2>
      <Masonry
        breakpointCols={breakpointColumns}
        className="flex -ml-4 w-auto"
        columnClassName="pl-4 bg-clip-padding"
      >
        {projects.map((project) => (
          <div key={project.slug} className="mb-4">
            <ProjectCard {...project} imageUrl={project.imageUrl} />
          </div>
        ))}
      </Masonry>
    </section>
  )
}
