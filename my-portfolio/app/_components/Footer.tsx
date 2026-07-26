"use client"

export default function Footer() {
  return (
    <footer className="w-full max-w-[720px] mx-auto mt-16 px-5 lg:px-0 pb-8">
      <div className="border-t border-neutral-800 pt-6 flex items-center justify-between text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Aimal Shah</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-white transition-colors"
        >
          Back to top
        </button>
      </div>
    </footer>
  )
}
