import { motion } from 'framer-motion'
import { useWeather } from '../hooks/useWeather'

export default function Weather() {
  const { weather, loading, error } = useWeather()

  if (loading) {
    return (
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl min-w-[180px]">
        <div className="animate-pulse space-y-2">
          <div className="h-3 bg-white/10 rounded w-16" />
          <div className="h-6 bg-white/10 rounded w-20" />
          <div className="h-3 bg-white/10 rounded w-24" />
        </div>
      </div>
    )
  }

  if (error || !weather) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl min-w-[180px]"
      >
        <p className="text-xs text-white/30 text-center">Weather unavailable</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl min-w-[180px]"
    >
      <p className="text-[10px] text-white/40 uppercase tracking-widest font-medium mb-1">
        {weather.city}
      </p>

      <div className="flex items-center gap-2">
        <span className="text-3xl font-bold text-white/90">
          {weather.temp}°
        </span>
        <span className="text-[10px] text-white/50 uppercase">
          {weather.condition}
        </span>
      </div>

      <div className="flex items-center gap-1.5 mt-1">
        <div className="w-6 h-6 flex items-center justify-center">
          <img
            src={weather.icon}
            alt={weather.condition}
            className="w-6 h-6"
            loading="lazy"
          />
        </div>
        <span className="text-xs text-white/40 capitalize">
          {weather.condition.toLowerCase()}
        </span>
      </div>
    </motion.div>
  )
}
