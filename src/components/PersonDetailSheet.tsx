import type { Person } from '../types'
import { AnimatedCount } from './AnimatedCount'
import { BottomSheet } from './BottomSheet'
import { CountControls } from './CountControls'

type PersonDetailSheetProps = {
  person: Person | null
  onClose: () => void
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
  onDelete: (id: string) => void
}

export function PersonDetailSheet({
  person,
  onClose,
  onIncrement,
  onDecrement,
  onDelete,
}: PersonDetailSheetProps) {
  const handleDelete = () => {
    if (!person) return
    if (window.confirm(`Ta bort ${person.name}?`)) {
      onDelete(person.id)
      onClose()
    }
  }

  return (
    <BottomSheet open={person !== null} onClose={onClose} title={person?.name ?? ''}>
      {person && (
        <div className="flex flex-col items-center gap-6">
          <div className="card flex h-20 w-20 items-center justify-center rounded-2xl text-5xl">
            🍺
          </div>

          <AnimatedCount
            value={person.count}
            className="text-5xl font-bold tracking-[-0.03em] text-beer-dark"
          />

          <CountControls
            size="lg"
            onIncrement={() => onIncrement(person.id)}
            onDecrement={() => onDecrement(person.id)}
          />

          <button
            type="button"
            onClick={handleDelete}
            className="mt-2 w-full rounded-2xl border border-red-200 bg-red-50 py-3.5 text-sm font-semibold text-red-600 transition active:bg-red-100"
          >
            Ta bort spelare
          </button>
        </div>
      )}
    </BottomSheet>
  )
}
