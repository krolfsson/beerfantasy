import { motion } from 'framer-motion'
import type { Person } from '../types'
import { AnimatedCount } from './AnimatedCount'
import { CountControls } from './CountControls'

type PersonRowProps = {
  person: Person
  rank: number
  onSelect: (person: Person) => void
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <span
        aria-label="Plats 1"
        className="rank-gold flex h-9 w-9 items-center justify-center rounded-xl text-base"
      >
        👑
      </span>
    )
  }

  const styles: Record<number, string> = {
    2: 'rank-silver text-gray-600',
    3: 'rank-bronze text-amber-950',
  }

  const badgeClass = styles[rank] ?? 'rank-default text-gray-500'

  return (
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold tabular-nums ${badgeClass}`}
    >
      {rank}
    </span>
  )
}

export function PersonRow({
  person,
  rank,
  onSelect,
  onIncrement,
  onDecrement,
}: PersonRowProps) {
  const isLeader = rank === 1

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 500, damping: 38, mass: 0.8 }}
      className={`flex items-center gap-2 rounded-2xl px-3 py-3 ${isLeader ? 'card-leader' : 'card'}`}
      whileTap={{ scale: 0.985 }}
    >
      <button
        type="button"
        onClick={() => onSelect(person)}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-xl py-0.5 text-left transition active:opacity-70"
      >
        <div className="shrink-0">
          <RankBadge rank={rank} />
        </div>

        <span
          className={`min-w-0 flex-1 truncate text-[0.95rem] font-semibold tracking-[-0.01em] ${
            isLeader ? 'text-ink' : 'text-ink/90'
          }`}
        >
          {person.name}
        </span>

        <AnimatedCount
          value={person.count}
          className={`text-base font-bold tracking-tight ${isLeader ? 'text-beer-dark' : 'text-ink'}`}
        />
      </button>

      <CountControls
        onIncrement={() => onIncrement(person.id)}
        onDecrement={() => onDecrement(person.id)}
      />
    </motion.div>
  )
}
