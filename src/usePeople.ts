import { useCallback, useEffect, useState } from 'react'
import { supabase, type PlayerRow } from './lib/supabase'
import type { Person } from './types'

function sortPeople(people: Person[]): Person[] {
  return [...people].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'sv'))
}

function mapRow(row: PlayerRow): Person {
  return { id: row.id, name: row.name, count: row.count }
}

async function fetchPlayers(): Promise<Person[]> {
  const { data, error } = await supabase.from('players').select('id,name,count')
  if (error) throw error
  return sortPeople((data ?? []).map(mapRow))
}

export function usePeople() {
  const [people, setPeople] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      const next = await fetchPlayers()
      setPeople(next)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kunde inte ladda spelare')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()

    const channel = supabase
      .channel('players-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'players' },
        () => {
          void refresh()
        },
      )
      .subscribe()

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [refresh])

  const totalCount = people.reduce((sum, person) => sum + person.count, 0)

  const increment = useCallback(
    async (id: string) => {
      const { error: rpcError } = await supabase.rpc('adjust_player_count', {
        player_id: id,
        delta: 1,
      })
      if (rpcError) {
        setError(rpcError.message)
        return
      }
      await refresh()
    },
    [refresh],
  )

  const decrement = useCallback(
    async (id: string) => {
      const { error: rpcError } = await supabase.rpc('adjust_player_count', {
        player_id: id,
        delta: -1,
      })
      if (rpcError) {
        setError(rpcError.message)
        return
      }
      await refresh()
    },
    [refresh],
  )

  const addPerson = useCallback(
    async (name: string) => {
      const trimmed = name.trim()
      if (!trimmed) return false

      const { error: insertError } = await supabase.from('players').insert({
        name: trimmed,
        count: 0,
      })

      if (insertError) {
        setError(insertError.message)
        return false
      }

      await refresh()
      return true
    },
    [refresh],
  )

  const deletePerson = useCallback(
    async (id: string) => {
      const { error: deleteError } = await supabase.from('players').delete().eq('id', id)
      if (deleteError) {
        setError(deleteError.message)
        return
      }
      await refresh()
    },
    [refresh],
  )

  return {
    people: sortPeople(people),
    totalCount,
    loading,
    error,
    increment,
    decrement,
    addPerson,
    deletePerson,
  }
}
