"use client"

import { useReducer, useCallback, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Home, FolderKanban, FileText, Mail } from "lucide-react"

type DockState = { isOpen: boolean }
type DockAction = { type: "TOGGLE" } | { type: "CLOSE" }

function dockReducer(state: DockState, action: DockAction): DockState {
  switch (action.type) {
    case "TOGGLE":
      return { isOpen: !state.isOpen }
    case "CLOSE":
      return { isOpen: false }
  }
}

export default function NavBar() {
  const pathname = usePathname()
  const [dock, dispatch] = useReducer(dockReducer, { isOpen: false })

  const close = useCallback(() => dispatch({ type: "CLOSE" }), [])

  useEffect(() => {
    close()
  }, [pathname, close])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-5">
      <div
        className={`pointer-events-auto mt-3 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${dock.isOpen
          ? "bg-neutral-900/90 backdrop-blur-md rounded-2xl"
          : "bg-neutral-900/80 backdrop-blur-md rounded-[24px]"
          } border border-neutral-700 overflow-hidden`}
        style={{ maxWidth: dock.isOpen ? "320px" : "220px" }}
      >
        <div className="flex items-center justify-between px-4 h-12 min-w-[180px]">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/profile.jpeg"
              alt="profile"
              className="rounded-full"
              width={26}
              height={26}
            />
            <span className="text-sm font-medium text-white">Aimal Shah</span>
          </Link>

          <button
            onClick={() => dispatch({ type: "TOGGLE" })}
            className="flex flex-col gap-1 p-2 ml-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-[2px] bg-neutral-400 transition-all duration-200 ${dock.isOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
            />
            <span
              className={`block w-5 h-[2px] bg-neutral-400 transition-all duration-200 ${dock.isOpen ? "opacity-0" : ""
                }`}
            />
            <span
              className={`block w-5 h-[2px] bg-neutral-400 transition-all duration-200 ${dock.isOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
            />
          </button>
        </div>

        <div
          className={`transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${dock.isOpen ? "max-h-80 opacity-100 pb-5 px-5" : "max-h-0 opacity-0"
            }`}
        >
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-800">
            <Link
              href="/"
              onClick={close}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-800/60 backdrop-blur-sm text-sm text-neutral-300 hover:text-white hover:border-neutral-500 hover:bg-neutral-700/60 transition-all"
            >
              <Home className="w-4 h-4 shrink-0" />
              Home
            </Link>
            <Link
              href="/projects"
              onClick={close}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-800/60 backdrop-blur-sm text-sm text-neutral-300 hover:text-white hover:border-neutral-500 hover:bg-neutral-700/60 transition-all"
            >
              <FolderKanban className="w-4 h-4 shrink-0" />
              Projects
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="col-span-2 flex items-center gap-2 px-4 py-3 rounded-xl border border-green-500/30 bg-green-500/10 backdrop-blur-sm text-sm text-green-400 hover:text-green-300 hover:border-green-400 hover:bg-green-500/20 transition-all"
            >
              <FileText className="w-4 h-4 shrink-0" />
              Resume
            </a>
            <a
              href="mailto:aimalshah62@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="col-span-2 flex items-center gap-2 px-4 py-3 rounded-xl border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm text-sm text-blue-400 hover:text-blue-300 hover:border-blue-400 hover:bg-blue-500/20 transition-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
