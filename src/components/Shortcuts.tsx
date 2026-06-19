import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { DEFAULT_SHORTCUTS } from '../data/defaults'
import type { Shortcut } from '../types'

function getFaviconUrl(url: string): string {
  try {
    const host = new URL(url).hostname
    return `https://www.google.com/s2/favicons?domain=${host}&sz=64`
  } catch {
    return ''
  }
}

function getInitials(title: string): string {
  return title.slice(0, 2).toUpperCase()
}

const COLORS = [
  'from-indigo-500 to-purple-600',
  'from-emerald-500 to-teal-600',
  'from-rose-500 to-pink-600',
  'from-amber-500 to-orange-600',
  'from-cyan-500 to-blue-600',
  'from-violet-500 to-fuchsia-600',
]

export default function Shortcuts() {
  const [shortcuts, setShortcuts] = useLocalStorage<Shortcut[]>('shortcuts', DEFAULT_SHORTCUTS)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [editing, setEditing] = useState(false)

  function addShortcut(e: React.FormEvent) {
    e.preventDefault()
    const t = title.trim()
    const u = url.trim()
    if (!t || !u) return

    const fullUrl = u.startsWith('http') ? u : `https://${u}`
    setShortcuts((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: t, url: fullUrl },
    ])
    setTitle('')
    setUrl('')
    setAdding(false)
  }

  function removeShortcut(id: string) {
    setShortcuts((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-center gap-2 mb-3">
        <h2 className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-medium">
          Quick Launch
        </h2>
        <button
          onClick={() => { setEditing(!editing); setAdding(false) }}
          className={`p-1 transition-colors ${editing ? 'text-indigo-400' : 'text-white/20 hover:text-white/40'}`}
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 flex-wrap">
        <AnimatePresence mode="popLayout">
          {shortcuts.map((s, i) => (
            <motion.a
              key={s.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col items-center gap-1.5"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-lg hover:bg-white/10 hover:border-white/20 hover:scale-110 hover:shadow-xl transition-all duration-200">
                <img
                  src={getFaviconUrl(s.url)}
                  alt={s.title}
                  className="w-6 h-6 rounded"
                  onError={(e) => {
                    const target = e.currentTarget
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      const fallback = document.createElement('span')
                      fallback.className = `text-xs font-bold text-white/70 bg-gradient-to-br ${COLORS[i % COLORS.length]} w-6 h-6 rounded flex items-center justify-center`
                      fallback.textContent = getInitials(s.title)
                      parent.appendChild(fallback)
                    }
                  }}
                />
                {editing && (
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      removeShortcut(s.id)
                    }}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500/90 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>
              <span className="text-[10px] text-white/40 group-hover:text-white/60 transition-colors">
                {s.title}
              </span>
            </motion.a>
          ))}
        </AnimatePresence>

        {(editing || shortcuts.length < 12) && !editing && (
          <motion.button
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setAdding(true)}
            className="flex flex-col items-center gap-1.5 group"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 backdrop-blur-sm border border-dashed border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-200">
              <svg className="w-4 h-4 text-white/30 group-hover:text-white/50 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </div>
            <span className="text-[10px] text-white/30">Add</span>
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {adding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mt-3"
          >
            <form onSubmit={addShortcut} className="flex items-center gap-2 justify-center">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Name"
                className="w-24 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white/70 placeholder:text-white/30 focus:outline-none focus:border-indigo-500/40"
              />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="URL"
                className="w-36 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white/70 placeholder:text-white/30 focus:outline-none focus:border-indigo-500/40"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-xs font-medium rounded-lg transition-colors"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="px-3 py-1.5 text-white/30 hover:text-white/50 text-xs transition-colors"
              >
                Cancel
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
