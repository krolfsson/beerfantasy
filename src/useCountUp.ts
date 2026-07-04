import { useEffect, useRef, useState } from 'react'

export function useCountUp(target: number) {
  const [value, setValue] = useState(0)
  const displayRef = useRef(0)

  useEffect(() => {
    const start = displayRef.current
    const delta = target - start
    if (delta === 0) return

    const duration =
      start === 0 && target > 0
        ? 5000
        : Math.min(1200, Math.max(300, Math.abs(delta) * 60))

    let startTime: number | null = null
    let frame = 0

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      const next = progress >= 1 ? target : Math.round(start + delta * eased)
      displayRef.current = next
      setValue(next)
      if (progress < 1) frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [target])

  return value
}
