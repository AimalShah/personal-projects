import Link from "next/link"
import Image from "next/image"
import type { ProjectFrontmatter } from "@/lib/types"

interface ProjectCardProps extends ProjectFrontmatter {
  imageUrl?: string
}

export default function ProjectCard({
  title,
  description,
  tags,
  slug,
  imageUrl,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="group block">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-neutral-700">
        <div className="aspect-video bg-neutral-800 flex items-center justify-center border-b border-neutral-800 relative overflow-hidden">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={`${title} screenshot`}
              fill
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="flex flex-col items-center gap-1 text-neutral-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span className="text-xs">Add screenshot</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold text-white mb-1.5">
            {title}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2 mb-3 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded border border-neutral-700 bg-neutral-800 text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
