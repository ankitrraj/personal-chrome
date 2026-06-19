import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import Clock from './components/Clock'
import Todo from './components/Todo'
import Notes from './components/Notes'
import Search from './components/Search'
import Weather from './components/Weather'
import Shortcuts from './components/Shortcuts'
import SettingsPanel from './components/Settings'
import { useLocalStorage } from './hooks/useLocalStorage'
import { DEFAULT_SETTINGS } from './data/defaults'
import type { Settings } from './types'

function SettingsIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

const BACKGROUND_STYLES: Record<string, string> = {
  default: 'bg-[#0c0c14]',
  midnight: 'bg-gradient-to-br from-[#0f0c29] via-[#1a1a3e] to-[#24243e]',
  cyberpunk: 'bg-gradient-to-br from-[#0d0221] via-[#1a0533] to-[#3a015c]',
  forest: 'bg-gradient-to-br from-[#0a1a10] via-[#0f2818] to-[#1a3a2a]',
  ocean: 'bg-gradient-to-br from-[#0a1628] via-[#0f1f3a] to-[#1a2a4a]',
}

const LIGHT_BACKGROUND_STYLES: Record<string, string> = {
  default: 'bg-gradient-to-br from-[#f0f0f5] to-[#e0e0eb]',
  midnight: 'bg-gradient-to-br from-[#e8e8f0] via-[#d0d0e8] to-[#c0c0e0]',
  cyberpunk: 'bg-gradient-to-br from-[#f0e8f5] via-[#e0d0f0] to-[#d0c0e8]',
  forest: 'bg-gradient-to-br from-[#e8f0ea] via-[#d0e8d8] to-[#c0e0d0]',
  ocean: 'bg-gradient-to-br from-[#e8ecf5] via-[#d0d8f0] to-[#c0d0e8]',
}

export default function App() {
  const [settings, setSettings] = useLocalStorage<Settings>('settings', DEFAULT_SETTINGS)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode)
  }, [settings.darkMode])

  const handleUpdateSettings = useCallback(
    (updated: Settings) => {
      setSettings(updated)
    },
    [setSettings],
  )

  const bgClass = settings.darkMode
    ? BACKGROUND_STYLES[settings.background] || BACKGROUND_STYLES.default
    : LIGHT_BACKGROUND_STYLES[settings.background] || LIGHT_BACKGROUND_STYLES.default

  if (!mounted) return null

  return (
    <div
      className={`relative min-h-screen ${bgClass} ${
        settings.darkMode ? 'text-white' : 'text-gray-900'
      } transition-colors duration-500 overflow-hidden`}
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Settings trigger */}
      <button
        onClick={() => setSettingsOpen(true)}
        className={`fixed top-5 right-5 z-30 p-2.5 rounded-xl transition-all duration-200 ${
          settings.darkMode
            ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-white/40 hover:text-white/70'
            : 'bg-black/5 hover:bg-black/10 border border-black/10 text-black/40 hover:text-black/70'
        } backdrop-blur-sm shadow-lg`}
      >
        <SettingsIcon />
      </button>

      {/* Main layout */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top section: Clock center, Weather right */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 pt-16 pb-4">
          {/* Center section */}
          <div className="w-full max-w-6xl mx-auto flex flex-col items-center gap-8">
            <Clock username={settings.username} />
            <Search />

            {/* Weather - below search on mobile, side on desktop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-full flex justify-center"
            >
              {settings.showWeather && <Weather />}
            </motion.div>
          </div>
        </div>

        {/* Bottom section: Left widgets + Shortcuts */}
        <div className="px-4 pb-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Left widgets */}
              <div className="flex flex-col gap-4 lg:w-72 lg:order-1 order-2">
                {settings.showTodo && <Todo />}
                {settings.showNotes && <Notes />}
              </div>

              {/* Shortcuts - center on desktop */}
              <div className="flex-1 flex items-end justify-center lg:order-2 order-1 mb-4 lg:mb-0">
                {settings.showShortcuts && <Shortcuts />}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings panel */}
      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onUpdate={handleUpdateSettings}
      />
    </div>
  )
}
