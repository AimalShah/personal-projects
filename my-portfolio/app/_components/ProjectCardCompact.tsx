import Link from "next/link"
import type { ProjectFrontmatter } from "@/lib/types"

const statusColors: Record<string, string> = {
  complete: "bg-green-500/10 text-green-400 border-green-500/30",
  incomplete: "bg-amber-500/10 text-amber-400 border-amber-500/30",
}

export default function ProjectCardCompact({
  title,
  description,
  tags,
  slug,
  status,
  onTagClick,
}: ProjectFrontmatter & { onTagClick?: (tag: string) => void }) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group block rounded-lg border border-neutral-800 bg-neutral-900 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-700"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-white group-hover:text-neutral-200 transition-colors">
          {title}
        </h3>
        <span
          className={`shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded border ${
            statusColors[status] || "bg-neutral-500/10 text-neutral-400 border-neutral-500/30"
          }`}
        >
          {status}
        </span>
      </div>
      <p className="text-xs text-gray-500 line-clamp-2 mb-2 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-1">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={(e) => {
              e.preventDefault()
              onTagClick?.(tag)
            }}
            className="text-[10px] px-1.5 py-0.5 rounded border border-neutral-700 bg-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </Link>
  )
}
