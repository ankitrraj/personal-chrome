import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useLocalStorage } from '../hooks/useLocalStorage'

function MarkdownIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
      <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" />
      <path d="M9 14l1.5-2 1.5 2" />
      <path d="M12 14l1.5-2 1.5 2" />
      <path d="M9 10h.01M12 10h.01" />
    </svg>
  )
}

function renderMarkdown(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      if (line.startsWith('### ')) return `<h3 class="text-sm font-semibold text-white/80 mt-3 mb-1">${line.slice(4)}</h3>`
      if (line.startsWith('## ')) return `<h2 class="text-base font-semibold text-white/80 mt-4 mb-1">${line.slice(3)}</h2>`
      if (line.startsWith('# ')) return `<h1 class="text-lg font-bold text-white/90 mt-4 mb-2">${line.slice(2)}</h1>`
      if (line.startsWith('- ')) return `<li class="text-sm text-white/70 ml-4 list-disc">${line.slice(2)}</li>`
      if (line.startsWith('* ')) return `<li class="text-sm text-white/70 ml-4 list-disc">${line.slice(2)}</li>`
      if (/^\d+\. /.test(line)) return `<li class="text-sm text-white/70 ml-4 list-decimal">${line.replace(/^\d+\. /, '')}</li>`
      if (line.startsWith('> ')) return `<blockquote class="text-sm text-white/60 italic border-l-2 border-indigo-500/50 pl-3 my-1">${line.slice(2)}</blockquote>`
      if (line.startsWith('```')) return `<pre class="text-xs text-white/60 bg-white/5 rounded-lg p-3 my-2 overflow-x-auto font-mono">${line.slice(3)}</pre>`
      if (line === '') return '<br/>'
      return `<p class="text-sm text-white/70 leading-relaxed">${line}</p>`
    })
    .join('\n')
}

export default function Notes() {
  const [notes, setNotes] = useLocalStorage('notes', '')
  const [preview, setPreview] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()
  const editorRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function handleChange(value: string) {
    setNotes(value)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider">
          Scratch Pad
        </h2>
        <button
          onClick={() => setPreview(!preview)}
          className={`flex items-center gap-1.5 text-xs transition-colors ${
            preview ? 'text-indigo-400' : 'text-white/40 hover:text-white/60'
          }`}
        >
          <MarkdownIcon />
          {preview ? 'Edit' : 'Preview'}
        </button>
      </div>

      {preview ? (
        <div
          className="min-h-[180px] max-h-[260px] overflow-y-auto prose prose-invert scrollbar-thin"
          dangerouslySetInnerHTML={{ __html: notes ? renderMarkdown(notes) : '<p class="text-sm text-white/30">Nothing here yet...</p>' }}
        />
      ) : (
        <textarea
          ref={editorRef}
          value={notes}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Write your notes here... (markdown supported)"
          className="w-full min-h-[180px] max-h-[260px] bg-transparent text-sm text-white/70 placeholder:text-white/20 resize-none focus:outline-none scrollbar-thin leading-relaxed"
        />
      )}
    </motion.div>
  )
}
