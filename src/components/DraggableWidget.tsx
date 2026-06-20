import { useRef, useState, useCallback, useEffect } from 'react'

interface Pos {
  x: number
  y: number
}

interface Props {
  id: string
  defaultPosition: Pos
  children: React.ReactNode
  enabled?: boolean
  className?: string
  style?: React.CSSProperties
}

export function clearWidgetPositions() {
  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.startsWith('widget-pos-')) {
      keys.push(key)
    }
  }
  keys.forEach(key => localStorage.removeItem(key))
}

export default function DraggableWidget({ id, defaultPosition, children, enabled, className, style }: Props) {
  const [pos, setPos] = useState<Pos>(() => {
    try {
      const saved = localStorage.getItem(`widget-pos-${id}`)
      if (saved) return JSON.parse(saved)
    } catch {}
    return defaultPosition
  })
  const [dragging, setDragging] = useState(false)
  const elRef = useRef<HTMLDivElement>(null)

  const dragRef = useRef({
    startX: 0,
    startY: 0,
    startPos: { x: 0, y: 0 },
    hasMoved: false,
  })
  const posRef = useRef(pos)
  posRef.current = pos
  const enabledRef = useRef(enabled)
  enabledRef.current = enabled

  const save = useCallback((newPos: Pos) => {
    setPos(newPos)
    try {
      localStorage.setItem(`widget-pos-${id}`, JSON.stringify(newPos))
    } catch {}
  }, [id])

  useEffect(() => {
    const el = elRef.current
    if (!el || !enabled) return

    const onDown = (e: PointerEvent) => {
      if (!enabledRef.current) return
      const target = e.target as HTMLElement
      if (target.closest('button, input, textarea, select, a, [role="button"], [contenteditable]')) return

      e.preventDefault()
      el.setPointerCapture(e.pointerId)

      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        startPos: { ...posRef.current },
        hasMoved: false,
      }
      setDragging(true)
    }

    el.addEventListener('pointerdown', onDown)
    return () => el.removeEventListener('pointerdown', onDown)
  }, [enabled])

  useEffect(() => {
    if (!dragging) return

    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - dragRef.current.startX
      const dy = e.clientY - dragRef.current.startY

      if (!dragRef.current.hasMoved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return
      dragRef.current.hasMoved = true

      setPos({
        x: dragRef.current.startPos.x + dx,
        y: dragRef.current.startPos.y + dy,
      })
    }

    const onUp = () => {
      if (dragRef.current.hasMoved) {
        save(posRef.current)
      }
      setDragging(false)
    }

    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('pointercancel', onUp)

    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointercancel', onUp)
    }
  }, [dragging, save])

  return (
    <div
      ref={elRef}
      className={className}
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        cursor: enabled ? (dragging ? 'grabbing' : 'grab') : 'default',
        touchAction: enabled ? 'none' : undefined,
        userSelect: enabled ? 'none' : undefined,
        zIndex: dragging ? 1000 : 1,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
