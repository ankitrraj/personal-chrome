import { motion, AnimatePresence } from 'framer-motion'
import type { Settings as SettingsType } from '../types'
import { BACKGROUNDS } from '../data/defaults'
import { clearWidgetPositions } from './DraggableWidget'

function CloseIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
  settings: SettingsType
  onUpdate: (settings: SettingsType) => void
  onResetLayout?: () => void
}

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`relative w-9 h-5 rounded-full transition-colors duration-200 ${
        enabled ? 'bg-indigo-500' : 'bg-white/10'
      }`}
    >
      <span
        className={`block w-3.5 h-3.5 bg-white rounded-full shadow transition-transform duration-200 ${
          enabled ? 'translate-x-[18px]' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

export default function SettingsPanel({ isOpen, onClose, settings, onUpdate, onResetLayout }: SettingsPanelProps) {
  function update<K extends keyof SettingsType>(key: K, value: SettingsType[K]) {
    onUpdate({ ...settings, [key]: value })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-[#0a0a0f]/95 backdrop-blur-2xl border-l border-white/10 z-50 shadow-2xl overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-semibold text-white/90">Settings</h2>
                <button
                  onClick={onClose}
                  className="p-1.5 text-white/40 hover:text-white/80 transition-colors rounded-lg hover:bg-white/5"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="space-y-8">
                {/* Username */}
                <section>
                  <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                    Profile
                  </h3>
                  <div className="space-y-2">
                    <label className="text-xs text-white/50">Display Name</label>
                    <input
                      type="text"
                      value={settings.username}
                      onChange={(e) => update('username', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/80 placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                </section>

                {/* Background */}
                <section>
                  <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                    Background
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {BACKGROUNDS.map((bg) => (
                      <button
                        key={bg.name}
                        onClick={() => update('background', bg.name)}
                        className={`relative h-14 rounded-xl border overflow-hidden transition-all duration-200 ${
                          settings.background === bg.name
                            ? 'border-indigo-500 ring-1 ring-indigo-500/50 scale-105'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className={`absolute inset-0 ${bg.value}`} />
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {BACKGROUNDS.map((bg) => (
                      <span
                        key={bg.name}
                        className={`text-[10px] text-center ${
                          settings.background === bg.name ? 'text-indigo-400' : 'text-white/30'
                        }`}
                      >
                        {bg.label}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Widgets */}
                <section>
                  <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                    Widgets
                  </h3>
                  <div className="space-y-3">
                    {[
                      { key: 'showTodo' as const, label: 'Todo List' },
                      { key: 'showNotes' as const, label: 'Scratch Pad' },
                      { key: 'showWeather' as const, label: 'Weather' },
                      { key: 'showShortcuts' as const, label: 'Quick Launch' },
                      { key: 'showTimer' as const, label: 'Timer' },
                    ].map(({ key, label }) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-sm text-white/70">{label}</span>
                        <Toggle
                          enabled={settings[key]}
                          onChange={(v) => update(key, v)}
                        />
                      </div>
                    ))}
                  </div>
                </section>

                {/* Theme */}
                <section>
                  <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                    Theme
                  </h3>
                  <button
                    onClick={() => update('darkMode', !settings.darkMode)}
                    className="flex items-center justify-between w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-3 transition-colors"
                  >
                    <span className="text-sm text-white/70">
                      {settings.darkMode ? 'Dark Mode' : 'Light Mode'}
                    </span>
                    <span className={settings.darkMode ? 'text-indigo-400' : 'text-amber-400'}>
                      {settings.darkMode ? <MoonIcon /> : <SunIcon />}
                    </span>
                  </button>
                </section>

                {/* Layout */}
                <section>
                  <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                    Layout
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white/70">Adjust Mode</span>
                      <Toggle
                        enabled={settings.widgetDragEnabled}
                        onChange={(v) => update('widgetDragEnabled', v)}
                      />
                    </div>
                    <button
                      onClick={() => {
                        clearWidgetPositions()
                        onResetLayout?.()
                      }}
                      className="flex items-center justify-between w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-3 transition-colors"
                    >
                      <span className="text-sm text-white/70">Reset Widget Positions</span>
                      <svg className="w-4 h-4 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="1 4 1 10 7 10" />
                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                      </svg>
                    </button>
                  </div>
                </section>

                {/* Keyboard Shortcuts */}
                <section>
                  <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                    Keyboard Shortcuts
                  </h3>
                  <div className="space-y-2 bg-white/5 rounded-xl p-4">
                    {[
                      { keys: '/', action: 'Focus search' },
                      { keys: 'Ctrl+K', action: 'Focus search' },
                      { keys: 'Esc', action: 'Close settings' },
                    ].map(({ keys, action }) => (
                      <div key={keys} className="flex items-center justify-between">
                        <span className="text-xs text-white/50">{action}</span>
                        <kbd className="px-2 py-0.5 text-[10px] text-white/40 bg-white/5 rounded font-mono border border-white/10">
                          {keys}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
