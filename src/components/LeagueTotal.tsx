import { useCountUp } from '../useCountUp'

type LeagueTotalProps = {
  totalCount: number
}

export function LeagueTotal({ totalCount }: LeagueTotalProps) {
  const displayCount = useCountUp(totalCount)

  return (
    <p className="mt-2 text-center text-[0.95rem] font-medium tracking-[-0.01em] text-muted">
      Total{' '}
      <span className="font-bold tabular-nums text-beer-dark">{displayCount}</span>{' '}
      druckna öl.
    </p>
  )
}
