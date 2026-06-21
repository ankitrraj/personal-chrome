import type { Settings, Shortcut, BackgroundPreset } from '../types'

export const DEFAULT_SETTINGS: Settings = {
  username: 'Developer',
  background: 'default',
  showTodo: true,
  showNotes: true,
  showWeather: true,
  showShortcuts: true,
  showTimer: true,
  darkMode: true,
  widgetDragEnabled: false,
}

export const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: '1', title: 'GitHub', url: 'https://github.com' },
  { id: '2', title: 'Gmail', url: 'https://mail.google.com' },
  { id: '3', title: 'YouTube', url: 'https://youtube.com' },
  { id: '4', title: 'ChatGPT', url: 'https://chat.openai.com' },
  { id: '5', title: 'DevDocs', url: 'https://devdocs.io' },
  { id: '6', title: 'Stack Overflow', url: 'https://stackoverflow.com' },
]

export const BACKGROUNDS: BackgroundPreset[] = [
  { name: 'default', value: 'bg-[#0a0a0f]', label: 'Deep Space' },
  { name: 'midnight', value: 'bg-gradient-to-br from-[#0f0c29] via-[#1a1a3e] to-[#24243e]', label: 'Midnight' },
  { name: 'cyberpunk', value: 'bg-gradient-to-br from-[#0d0221] via-[#1a0533] to-[#3a015c]', label: 'Cyberpunk' },
  { name: 'forest', value: 'bg-gradient-to-br from-[#0a1a10] via-[#0f2818] to-[#1a3a2a]', label: 'Forest' },
  { name: 'ocean', value: 'bg-gradient-to-br from-[#0a1628] via-[#0f1f3a] to-[#1a2a4a]', label: 'Ocean' },
]
