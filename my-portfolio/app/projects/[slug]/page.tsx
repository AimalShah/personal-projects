import Link from "next/link"
import { notFound } from "next/navigation"
import { compileMDX } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import { getAllProjects, getProjectBySlug } from "@/lib/get-project-data"
import { parseCallout } from "@/lib/callout"

export async function generateStaticParams() {
  const projects = getAllProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

interface PageProps {
  params: Promise<{ slug: string }>
}

const components = {
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
    />
  ),
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => {
    const childrenText = typeof props.children === 'string' ? props.children : ''
    const callout = parseCallout(childrenText)

    if (callout) {
      const borderColors = {
        info: 'border-blue-500',
        warning: 'border-yellow-500',
        tip: 'border-green-500',
      }
      const bgColors = {
        info: 'bg-blue-950/30',
        warning: 'bg-yellow-950/30',
        tip: 'bg-green-950/30',
      }
      const textColors = {
        info: 'text-blue-300',
        warning: 'text-yellow-300',
        tip: 'text-green-300',
      }

      const body = childrenText.replace(/^\[!([A-Za-z]+)\]\s*/m, '').trim()

      return (
        <div
          className={`${borderColors[callout.type]} ${bgColors[callout.type]} border-l-4 pl-4 py-3 my-4 rounded-r`}
        >
          <p className={`text-sm font-semibold ${textColors[callout.type]} mb-1`}>
            {callout.title}
          </p>
          {body && <p className="text-sm text-gray-300">{body}</p>}
        </div>
      )
    }

    return (
      <blockquote
        {...props}
        className="border-l-4 border-neutral-700 pl-4 py-2 my-4 text-gray-400 italic"
      />
    )
  },
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params

  let project
  try {
    project = getProjectBySlug(slug)
  } catch {
    notFound()
  }

  const { content } = await compileMDX({
    source: project.content,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeHighlight],
      },
    },
    components,
  })

  const { frontmatter } = project

  return (
    <main className="min-h-screen pt-10 pb-20">
      <div className="max-w-[720px] mx-auto px-5 lg:px-0">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-3">
            {frontmatter.title}
          </h1>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {frontmatter.tags.map((tag: string) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded border border-neutral-700 bg-neutral-800 text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            {frontmatter.repository && (
              <a
                href={frontmatter.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                </svg>
                Source
              </a>
            )}
            {frontmatter.liveUrl && (
              <a
                href={frontmatter.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Live Site
              </a>
            )}
          </div>
        </div>

        <div className="prose prose-invert max-w-none border-t border-neutral-800 pt-6">
          {content}
        </div>
      </div>
    </main>
  )
}
