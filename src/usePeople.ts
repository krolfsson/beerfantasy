import { useCallback, useEffect, useState } from 'react'
import type { Person } from './types'

const STORAGE_KEY = 'olympics-2026-people'

const SEED_DATA: Person[] = [
  { id: '1', name: 'Kristoffer', count: 128 },
  { id: '2', name: 'Louise', count: 113 },
  { id: '3', name: 'Peter', count: 97 },
  { id: '4', name: 'Niklas', count: 81 },
  { id: '5', name: 'Filip', count: 74 },
]

function loadPeople(): Person[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored) as Person[]
    }
  } catch {
    // fall through to seed data
  }
  return SEED_DATA
}

function sortPeople(people: Person[]): Person[] {
  return [...people].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'sv'))
}

export function usePeople() {
  const [people, setPeople] = useState<Person[]>(() => sortPeople(loadPeople()))

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(people))
  }, [people])

  const sortedPeople = sortPeople(people)

  const totalCount = people.reduce((sum, person) => sum + person.count, 0)

  const increment = useCallback((id: string) => {
    setPeople((prev) =>
      sortPeople(
        prev.map((person) =>
          person.id === id ? { ...person, count: person.count + 1 } : person,
        ),
      ),
    )
  }, [])

  const decrement = useCallback((id: string) => {
    setPeople((prev) =>
      sortPeople(
        prev.map((person) =>
          person.id === id
            ? { ...person, count: Math.max(0, person.count - 1) }
            : person,
        ),
      ),
    )
  }, [])

  const addPerson = useCallback((name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return false

    setPeople((prev) =>
      sortPeople([
        ...prev,
        { id: crypto.randomUUID(), name: trimmed, count: 0 },
      ]),
    )
    return true
  }, [])

  const deletePerson = useCallback((id: string) => {
    setPeople((prev) => prev.filter((person) => person.id !== id))
  }, [])

  return {
    people: sortedPeople,
    totalCount,
    increment,
    decrement,
    addPerson,
    deletePerson,
  }
}
