import { useState, type FormEvent } from 'react'
import { BottomSheet } from './BottomSheet'

type AddPersonSheetProps = {
  open: boolean
  onClose: () => void
  onAdd: (name: string) => Promise<boolean> | boolean
}

export function AddPersonSheet({ open, onClose, onAdd }: AddPersonSheetProps) {
  const [name, setName] = useState('')

  const handleClose = () => {
    setName('')
    onClose()
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (await onAdd(name)) {
      handleClose()
    }
  }

  return (
    <BottomSheet open={open} onClose={handleClose} title="Lägg till spelare">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Namn"
          autoFocus
          className="w-full rounded-2xl border border-gray-200/80 bg-gray-50/80 px-4 py-4 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-beer/50 focus:bg-white focus:ring-2 focus:ring-beer/15"
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="btn-plus w-full rounded-2xl py-4 text-base font-bold text-white transition enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Skapa spelare
        </button>
      </form>
    </BottomSheet>
  )
}
