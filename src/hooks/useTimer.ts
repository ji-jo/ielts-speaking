import { useEffect, useRef, useState } from 'react'

export function useTimer(durationSeconds: number, onComplete?: () => void) {
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds)
  const [isRunning, setIsRunning] = useState(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete
  const endTimeRef = useRef<number | null>(null)

  useEffect(() => {
    setSecondsLeft(durationSeconds)
    endTimeRef.current = null
  }, [durationSeconds])

  useEffect(() => {
    if (!isRunning) return

    if (endTimeRef.current === null) {
      endTimeRef.current = Date.now() + secondsLeft * 1000
    }

    const tick = () => {
      const remaining = Math.max(0, Math.round((endTimeRef.current! - Date.now()) / 1000))
      setSecondsLeft(remaining)
      if (remaining <= 0) {
        endTimeRef.current = null
        setIsRunning(false)
        onCompleteRef.current?.()
      }
    }

    tick()
    const id = setInterval(tick, 250)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning])

  return {
    secondsLeft,
    isRunning,
    start: () => setIsRunning(true),
    pause: () => {
      setIsRunning(false)
      endTimeRef.current = null
    },
    reset: () => {
      setIsRunning(false)
      endTimeRef.current = null
      setSecondsLeft(durationSeconds)
    },
    progress: ((durationSeconds - secondsLeft) / durationSeconds) * 100,
  }
}

export function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
