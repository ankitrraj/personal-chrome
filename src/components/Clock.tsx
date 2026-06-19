import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function getGreeting(hour: number): string {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export default function Clock({ username }: { username: string }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const hours = time.getHours()
  const minutes = time.getMinutes()
  const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="text-center"
    >
      <p className="text-lg text-white/60 font-medium mb-1">
        {getGreeting(hours)}, {username}
      </p>

      <h1 className="text-[6rem] sm:text-[7rem] md:text-[8rem] font-bold leading-none tracking-tight text-white/90 font-mono">
        {timeString}
      </h1>

      <p className="text-base text-white/50 mt-2 font-medium">
        {formatDate(time)}
      </p>
    </motion.div>
  )
}
