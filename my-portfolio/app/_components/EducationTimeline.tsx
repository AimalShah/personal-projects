"use client"

import { useEffect, useRef } from "react"
import { educationEntries } from "@/lib/education"

function TimelineEntry({
  entry,
}: {
  entry: (typeof educationEntries)[number]
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = "opacity 0.5s ease, transform 0.5s ease"
          el.style.opacity = "1"
          el.style.transform = "translateY(0)"
          observer.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative pl-8 pb-8 last:pb-0">
      <div className="absolute left-[7px] top-1 w-[2px] h-full bg-neutral-800 last:hidden" />
      <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-neutral-600 bg-[#111010]" />
      <div>
        <h3 className="text-base font-semibold text-white">{entry.degree}</h3>
        <p className="text-sm text-gray-400 mt-0.5">{entry.institution}</p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-xs text-gray-500">{entry.yearRange}</span>
          {entry.grade && (
            <>
              <span className="text-xs text-gray-500">·</span>
              <span className="text-xs text-gray-500">{entry.grade}</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function EducationTimeline() {
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6">Education</h2>
      <div className="relative">
        <div className="absolute left-[7px] top-1 w-[2px] bottom-1 bg-neutral-800" />
        {educationEntries.map((entry, i) => (
          <TimelineEntry key={i} entry={entry} />
        ))}
      </div>
    </div>
  )
}
