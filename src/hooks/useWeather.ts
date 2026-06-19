import { useState, useEffect } from 'react'
import type { WeatherData } from '../types'

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    async function fetchWeather() {
      try {
        const cached = localStorage.getItem('weather_cache')
        if (cached) {
          const parsed = JSON.parse(cached) as WeatherData & { timestamp: number }
          if (Date.now() - parsed.timestamp < 30 * 60 * 1000) {
            if (mounted) {
              setWeather(parsed)
              setLoading(false)
            }
            return
          }
        }

        const res = await fetch('https://wttr.in?format=j1')
        if (!res.ok) throw new Error('Weather fetch failed')
        const data = await res.json() as {
          current_condition: { temp_C: string; weatherDesc: { value: string }[]; weatherIconUrl: { value: string }[] }[]
          nearest_area: { areaName: { value: string }[] }[]
        }

        const cc = data.current_condition[0]
        const area = data.nearest_area[0]?.areaName[0]?.value || 'Unknown'

        const w: WeatherData & { timestamp: number } = {
          temp: parseInt(cc.temp_C),
          condition: cc.weatherDesc[0].value,
          icon: cc.weatherIconUrl[0].value,
          city: area,
          timestamp: Date.now(),
        }

        localStorage.setItem('weather_cache', JSON.stringify(w))

        if (mounted) {
          setWeather(w)
          setLoading(false)
        }
      } catch {
        if (mounted) {
          setError('Could not load weather')
          setLoading(false)
        }
      }
    }

    fetchWeather()
    return () => { mounted = false }
  }, [])

  return { weather, loading, error }
}
