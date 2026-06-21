import { useState, useCallback, useEffect } from 'react'
import Clock from './components/Clock'
import Todo from './components/Todo'
import Notes from './components/Notes'
import Search from './components/Search'
import Weather from './components/Weather'
import Shortcuts from './components/Shortcuts'
import Timer from './components/Timer'
import SettingsPanel from './components/Settings'
import DraggableWidget from './components/DraggableWidget'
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
  ocean: 'bg-gradient-to-br from-[#e8ecf5] via-[#d0d8f0] to-[#c0e0d0]',
}

export default function App() {
  const [settings, setSettings] = useLocalStorage<Settings>('settings', DEFAULT_SETTINGS)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [layoutKey, setLayoutKey] = useState(0)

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

  const handleResetLayout = useCallback(() => {
    setLayoutKey(k => k + 1)
  }, [])

  const bgClass = settings.darkMode
    ? BACKGROUND_STYLES[settings.background] || BACKGROUND_STYLES.default
    : LIGHT_BACKGROUND_STYLES[settings.background] || LIGHT_BACKGROUND_STYLES.default

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1920
  const vh = typeof window !== 'undefined' ? window.innerHeight : 1080

  const defaults = {
    clock: { x: Math.round((vw - 400) / 2), y: Math.round(vh * 0.06) },
    search: { x: Math.round((vw - 500) / 2), y: Math.round(vh * 0.24) },
    weather: { x: Math.round((vw - 300) / 2), y: Math.round(vh * 0.37) },
    timer: { x: Math.round((vw - 224) / 2), y: Math.round(vh * 0.50) },
    todo: { x: Math.max(20, Math.round(vw * 0.02)), y: Math.round(vh * 0.48) },
    notes: { x: Math.max(20, Math.round(vw * 0.02)), y: Math.round(vh * 0.68) },
    shortcuts: { x: Math.round(vw - 340), y: Math.round(vh * 0.48) },
  }

  if (!mounted) return null

  return (
    <div
      className={`min-h-screen ${bgClass} ${
        settings.darkMode ? 'text-white' : 'text-gray-900'
      } transition-colors duration-500 overflow-hidden`}
    >
      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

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

      {/* Draggable widgets */}
      <div className="fixed inset-0 z-10">
        <DraggableWidget key={`clock-${layoutKey}`} id="clock" defaultPosition={defaults.clock} enabled={settings.widgetDragEnabled}>
          <Clock username={settings.username} />
        </DraggableWidget>

        <DraggableWidget key={`search-${layoutKey}`} id="search" defaultPosition={defaults.search} enabled={settings.widgetDragEnabled}>
          <Search />
        </DraggableWidget>

        {settings.showWeather && (
          <DraggableWidget key={`weather-${layoutKey}`} id="weather" defaultPosition={defaults.weather} enabled={settings.widgetDragEnabled}>
            <Weather />
          </DraggableWidget>
        )}

        {settings.showTimer && (
          <DraggableWidget key={`timer-${layoutKey}`} id="timer" defaultPosition={defaults.timer} enabled={settings.widgetDragEnabled}>
            <Timer />
          </DraggableWidget>
        )}

        {settings.showTodo && (
          <DraggableWidget key={`todo-${layoutKey}`} id="todo" defaultPosition={defaults.todo} enabled={settings.widgetDragEnabled}>
            <Todo />
          </DraggableWidget>
        )}

        {settings.showNotes && (
          <DraggableWidget key={`notes-${layoutKey}`} id="notes" defaultPosition={defaults.notes} enabled={settings.widgetDragEnabled}>
            <Notes />
          </DraggableWidget>
        )}

        {settings.showShortcuts && (
          <DraggableWidget key={`shortcuts-${layoutKey}`} id="shortcuts" defaultPosition={defaults.shortcuts} enabled={settings.widgetDragEnabled}>
            <Shortcuts />
          </DraggableWidget>
        )}
      </div>

      {/* Settings panel */}
      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onUpdate={handleUpdateSettings}
        onResetLayout={handleResetLayout}
      />
    </div>
  )
}
