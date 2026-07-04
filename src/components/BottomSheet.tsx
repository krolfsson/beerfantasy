import { useEffect, type ReactNode } from 'react'

type BottomSheetProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function BottomSheet({ open, onClose, title, children }: BottomSheetProps) {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="Stäng"
        className="backdrop-enter absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        className="sheet-enter shadow-sheet relative z-10 w-full max-w-[430px] rounded-t-[1.75rem] border border-white/60 bg-white/95 px-6 pb-8 pt-5 backdrop-blur-xl"
      >
        <div className="mx-auto mb-5 h-1 w-9 rounded-full bg-gray-200/80" />
        <h2
          id="sheet-title"
          className="mb-5 text-center text-xl font-bold tracking-[-0.02em] text-ink"
        >
          {title}
        </h2>
        {children}
      </div>
    </div>
  )
}
