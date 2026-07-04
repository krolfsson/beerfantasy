import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type AnimatedCountProps = {
  value: number
  className?: string
}

export function AnimatedCount({ value, className = '' }: AnimatedCountProps) {
  const prev = useRef(value)
  const direction = value > prev.current ? 1 : value < prev.current ? -1 : 0

  useEffect(() => {
    prev.current = value
  }, [value])

  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: direction * 10, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: direction * -10, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2, ease: [0.34, 1.3, 0.64, 1] }}
          className="inline-block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
