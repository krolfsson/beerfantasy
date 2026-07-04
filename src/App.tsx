import { useState } from 'react'
import { LayoutGroup, motion } from 'framer-motion'
import { AddPersonSheet } from './components/AddPersonSheet'
import { LeagueTotal } from './components/LeagueTotal'
import { PersonDetailSheet } from './components/PersonDetailSheet'
import { PersonRow } from './components/PersonRow'
import type { Person } from './types'
import { usePeople } from './usePeople'

export default function App() {
  const { people, totalCount, loading, error, increment, decrement, addPerson, deletePerson } =
    usePeople()
  const [addOpen, setAddOpen] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null)

  const selectedFromList = selectedPerson
    ? people.find((person) => person.id === selectedPerson.id) ?? null
    : null

  return (
    <div className="app-bg mx-auto flex w-full max-w-[430px] flex-col overflow-hidden bg-white">
      <main className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden bg-white px-4 pb-4 pt-[max(0.35rem,env(safe-area-inset-top))]">
        <header className="flex shrink-0 flex-col items-center bg-white">
          <img
            src="/logo.jpg"
            alt="Beer Fantasy 2026"
            width={189}
            height={189}
            className="h-[5.2cm] w-[5.2cm] bg-white object-contain"
          />
        </header>

        <div className="mb-2 mt-1 flex shrink-0 justify-center">
          <LeagueTotal totalCount={totalCount} />
        </div>

        {error && (
          <p className="mb-2 shrink-0 rounded-xl bg-red-50 px-3 py-2 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="table-panel flex min-h-0 flex-1 flex-col p-3.5">
          <div className="list-scroll flex-1">
            {loading ? (
              <p className="py-8 text-center text-sm text-muted">Laddar spelare...</p>
            ) : (
              <LayoutGroup>
                <motion.ul layout className="space-y-2">
                  {people.map((person, index) => (
                    <motion.li key={person.id} layout>
                      <PersonRow
                        person={person}
                        rank={index + 1}
                        onSelect={setSelectedPerson}
                        onIncrement={increment}
                        onDecrement={decrement}
                      />
                    </motion.li>
                  ))}
                </motion.ul>
              </LayoutGroup>
            )}
          </div>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="btn-add-panel mt-3 flex w-full shrink-0 items-center justify-center gap-2 rounded-2xl py-3.5 text-[0.9rem] font-semibold tracking-[-0.01em] text-beer-dark transition active:scale-[0.98] active:bg-white"
          >
            <span className="text-lg leading-none text-beer">+</span>
            Lägg till spelare
          </button>
        </div>
      </main>

      <AddPersonSheet open={addOpen} onClose={() => setAddOpen(false)} onAdd={addPerson} />

      <PersonDetailSheet
        person={selectedFromList}
        onClose={() => setSelectedPerson(null)}
        onIncrement={increment}
        onDecrement={decrement}
        onDelete={deletePerson}
      />
    </div>
  )
}
