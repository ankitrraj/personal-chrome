import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Todo as TodoType } from '../types'

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
})

export default function Todo() {
  const [todos, setTodos] = useLocalStorage<TodoType[]>('todos', [])
  const [input, setInput] = useState('')

  function addTodo(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setTodos((prev) => [
      { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() },
      ...prev,
    ])
    setInput('')
  }

  function toggle(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  function remove(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const activeTodos = todos.filter((t) => !t.completed)
  const completedTodos = todos.filter((t) => t.completed)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider">
          Today's Tasks
        </h2>
        <span className="text-xs text-white/40 bg-white/5 px-2 py-1 rounded-md">
          {activeTodos.length} left
        </span>
      </div>

      <form onSubmit={addTodo} className="relative mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pr-10 text-sm text-white/80 placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-white/40 hover:text-indigo-400 transition-colors"
        >
          <PlusIcon />
        </button>
      </form>

      <div className="space-y-1 max-h-[260px] overflow-y-auto scrollbar-thin">
        <AnimatePresence initial={false}>
          {todos.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-white/30 text-center py-6"
            >
              No tasks yet. Add one above.
            </motion.p>
          )}

          {activeTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={toggle} onRemove={remove} />
          ))}

          {completedTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={toggle} onRemove={remove} />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function TodoItem({
  todo,
  onToggle,
  onRemove,
}: {
  todo: TodoType
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.2 }}
      className="group flex items-center gap-3 px-1 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={`relative w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
          todo.completed
            ? 'bg-indigo-500 border-indigo-500'
            : 'border-white/30 hover:border-indigo-400'
        }`}
      >
        {todo.completed && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-white"
          >
            <CheckIcon />
          </motion.span>
        )}
      </button>

      <span
        className={`flex-1 text-sm truncate ${
          todo.completed
            ? 'line-through text-white/30'
            : 'text-white/80'
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onRemove(todo.id)}
        className="p-1 text-white/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
      >
        <TrashIcon />
      </button>
    </motion.div>
  )
}
