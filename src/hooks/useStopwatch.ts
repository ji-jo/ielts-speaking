import { useEffect, useRef, useState } from 'react'
import { formatTime } from './useTimer'

export function useStopwatch() {
  const [secondsElapsed, setSecondsElapsed] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const runStartRef = useRef<number | null>(null)
  const baseElapsedRef = useRef(0)

  useEffect(() => {
    if (!isRunning) return
    runStartRef.current = Date.now()

    const tick = () => {
      const elapsed = baseElapsedRef.current + Math.floor((Date.now() - runStartRef.current!) / 1000)
      setSecondsElapsed(elapsed)
    }

    tick()
    const id = setInterval(tick, 250)
    return () => {
      clearInterval(id)
      baseElapsedRef.current += Math.floor((Date.now() - runStartRef.current!) / 1000)
    }
  }, [isRunning])

  return {
    secondsElapsed,
    isRunning,
    label: formatTime(secondsElapsed),
    start: () => setIsRunning(true),
    pause: () => setIsRunning(false),
    toggle: () => setIsRunning((r) => !r),
  }
}
