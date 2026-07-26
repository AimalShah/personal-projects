"use client"

import { useState, useMemo } from "react"
import { filterProjects } from "@/lib/filter-projects"
import ProjectCardCompact from "../_components/ProjectCardCompact"
import type { ProjectFrontmatter } from "@/lib/types"

interface ProjectsClientProps {
  projects: ProjectFrontmatter[]
}

type Tab = "complete" | "graveyard"

export default function ProjectsClient({ projects }: ProjectsClientProps) {
  const [activeTab, setActiveTab] = useState<Tab>("complete")
  const [query, setQuery] = useState("")
  const [activeTag, setActiveTag] = useState<string | undefined>()

  const filtered = useMemo(() => {
    const status = activeTab === "graveyard" ? "incomplete" : "complete"
    return filterProjects(projects, {
      query: query || undefined,
      activeTag,
      status,
    })
  }, [projects, query, activeTag, activeTab])

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    for (const p of projects) {
      for (const t of p.tags) tags.add(t)
    }
    return [...tags].sort()
  }, [projects])

  const graveyardCount = useMemo(
    () => projects.filter((p) => p.status === "incomplete").length,
    [projects]
  )

  const completeCount = useMemo(
    () => projects.filter((p) => p.status === "complete").length,
    [projects]
  )

  return (
    <main className="min-h-screen pt-20 pb-20">
      <div className="w-full max-w-[720px] mx-auto px-5 lg:px-0">
        <h1 className="text-xl font-bold text-white mb-6">All Projects</h1>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => { setActiveTab("complete"); setActiveTag(undefined) }}
            className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
              activeTab === "complete"
                ? "border-green-500/30 bg-green-500/10 text-green-400"
                : "border-neutral-700 bg-neutral-800 text-neutral-400 hover:text-white"
            }`}
          >
            Complete ({completeCount})
          </button>
          <button
            onClick={() => { setActiveTab("graveyard"); setActiveTag(undefined) }}
            className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
              activeTab === "graveyard"
                ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                : "border-neutral-700 bg-neutral-800 text-neutral-400 hover:text-white"
            }`}
          >
            Graveyard ({graveyardCount})
          </button>
        </div>

        {activeTab === "graveyard" && (
          <p className="text-sm text-gray-500 mb-4 italic">
            These are the projects I started with grand ambitions but never got around to finishing. Cemeteries have better completion rates.
          </p>
        )}

        <div className="flex flex-col gap-3 mb-6">
          <input
            type="text"
            placeholder="Search projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-3 py-2 rounded border border-neutral-700 bg-neutral-800 text-sm text-neutral-300 placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
          />

          {activeTag && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Filtering by:</span>
              <button
                onClick={() => setActiveTag(undefined)}
                className="text-xs px-2 py-0.5 rounded border border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors inline-flex items-center gap-1"
              >
                {activeTag}
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {allTags
              .filter((tag) => tag !== "featured" && tag !== "complete" && tag !== "incomplete")
              .map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? undefined : tag)}
                className={`text-xs px-2 py-0.5 rounded border transition-colors ${
                  activeTag === tag
                    ? "border-blue-500/30 bg-blue-500/10 text-blue-400"
                    : "border-neutral-700 bg-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-500"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((project) => (
            <ProjectCardCompact
              key={project.slug}
              {...project}
              onTagClick={(tag) => setActiveTag(tag)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-sm text-gray-500 text-center mt-12">
            No projects match your search.
          </p>
        )}
      </div>
    </main>
  )
}
