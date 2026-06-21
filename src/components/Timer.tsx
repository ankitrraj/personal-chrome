import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function Timer() {
  const [endTime, setEndTime] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem('timer-end')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })
  const [remaining, setRemaining] = useState(0)
  const [input, setInput] = useState('')
  const notifiedRef = useRef(false)

  useEffect(() => {
    if (endTime) {
      localStorage.setItem('timer-end', JSON.stringify(endTime))
    } else {
      localStorage.removeItem('timer-end')
    }
  }, [endTime])

  useEffect(() => {
    const update = () => {
      if (endTime) {
        const rem = Math.max(0, Math.floor((endTime - Date.now()) / 1000))
        setRemaining(rem)
        if (rem === 0) {
          setEndTime(null)
          if (!notifiedRef.current) {
            notifiedRef.current = true
            if (Notification.permission === 'granted') {
              new Notification('Timer Done!')
            }
          }
        }
      } else {
        setRemaining(0)
        notifiedRef.current = false
      }
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [endTime])

  const isRunning = endTime !== null && remaining > 0
  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  const display = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`

  const handleSet = () => {
    const val = parseInt(input, 10)
    if (!isNaN(val) && val > 0) {
      setEndTime(Date.now() + val * 60 * 1000)
      notifiedRef.current = false
      setInput('')
    }
  }

  const handleStart = () => {
    if (remaining > 0) {
      const target = Date.now() + remaining * 1000
      setEndTime(target)
      notifiedRef.current = false
    }
  }

  const handlePause = () => {
    setEndTime(null)
  }

  const handleReset = () => {
    setEndTime(null)
    setRemaining(0)
    setInput('')
    notifiedRef.current = false
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl w-56"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider">
          Timer
        </h2>
        {isRunning && <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />}
      </div>

      <div className="text-4xl font-bold text-white/90 font-mono text-center mb-4 tabular-nums">
        {display}
      </div>

      <div className="flex items-center gap-2 mb-3">
        <input
          type="number"
          min="1"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSet()}
          placeholder="Minutes"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/70 placeholder:text-white/30 focus:outline-none focus:border-indigo-500/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button
          onClick={handleSet}
          className="px-3 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-xs font-medium rounded-xl transition-colors"
        >
          Set
        </button>
      </div>

      <div className="flex gap-2">
        {isRunning ? (
          <button
            onClick={handlePause}
            className="flex-1 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-xl text-xs font-medium transition-colors"
          >
            Pause
          </button>
        ) : (
          <button
            onClick={handleStart}
            disabled={remaining === 0}
            className="flex-1 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-xl text-xs font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Start
          </button>
        )}
        <button
          onClick={handleReset}
          className="flex-1 py-2 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white/70 rounded-xl text-xs font-medium transition-colors"
        >
          Reset
        </button>
      </div>
    </motion.div>
  )
}
