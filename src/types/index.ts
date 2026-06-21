export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

export interface Shortcut {
  id: string
  title: string
  url: string
}

export interface WeatherData {
  temp: number
  condition: string
  icon: string
  city: string
}

export interface Settings {
  username: string
  background: string
  showTodo: boolean
  showNotes: boolean
  showWeather: boolean
  showShortcuts: boolean
  showTimer: boolean
  darkMode: boolean
  widgetDragEnabled: boolean
}

export type BackgroundPreset = {
  name: string
  value: string
  label: string
}
