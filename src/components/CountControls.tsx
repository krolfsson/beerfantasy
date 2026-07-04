import { useState, type MouseEvent } from 'react'

type CountControlsProps = {
  onIncrement: () => void
  onDecrement: () => void
  size?: 'sm' | 'lg'
}

export function CountControls({ onIncrement, onDecrement, size = 'sm' }: CountControlsProps) {
  const [pulsing, setPulsing] = useState(false)
  const buttonSize = size === 'lg' ? 'h-14 w-14 text-2xl' : 'h-11 w-11 text-xl'
  const minusSize = size === 'lg' ? 'h-12 w-12 text-xl' : 'h-9 w-9 text-lg'

  const handleIncrement = (event: MouseEvent) => {
    event.stopPropagation()
    setPulsing(true)
    onIncrement()
    window.setTimeout(() => setPulsing(false), 280)
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        aria-label="Minska med en öl"
        onClick={(event) => {
          event.stopPropagation()
          onDecrement()
        }}
        className={`${minusSize} btn-minus flex items-center justify-center rounded-full text-gray-400 transition active:scale-90 active:bg-gray-200`}
      >
        −
      </button>
      <button
        type="button"
        aria-label="Öka med en öl"
        onClick={handleIncrement}
        className={`${buttonSize} btn-plus ${pulsing ? 'animate-pulse-plus' : ''} flex items-center justify-center rounded-full font-bold text-white transition active:scale-90`}
      >
        +
      </button>
    </div>
  )
}
