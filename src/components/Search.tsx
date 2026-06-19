import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

function SearchIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

export default function Search() {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const query = inputRef.current?.value.trim()
    if (!query) return
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-full max-w-xl mx-auto"
    >
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl group-hover:border-white/20 focus-within:border-indigo-500/40 focus-within:ring-1 focus-within:ring-indigo-500/30 transition-all duration-300">
          <span className="pl-4 text-white/30 group-focus-within:text-indigo-400 transition-colors">
            <SearchIcon />
          </span>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search Google or type a URL..."
            className="flex-1 bg-transparent px-3 py-3.5 text-sm text-white/80 placeholder:text-white/30 focus:outline-none"
          />
          <button
            type="submit"
            className="mr-2 p-2 text-white/30 hover:text-white/80 transition-colors"
          >
            <ArrowIcon />
          </button>
          <kbd className="hidden sm:inline-flex mr-3 items-center gap-1 px-1.5 py-0.5 text-[10px] text-white/20 bg-white/5 rounded font-mono">
            /
          </kbd>
        </div>
      </form>
    </motion.div>
  )
}
