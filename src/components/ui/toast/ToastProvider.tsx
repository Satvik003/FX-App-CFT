import React, { createContext, useCallback, useMemo, useState } from 'react'
import type { Toast, ToastApi, ToastKind } from './toastTypes'

export const ToastContext = createContext<ToastApi | null>(null)

function makeId() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`
}

function kindStyles(kind: ToastKind) {
  if (kind === 'success') return 'border-chip-yes/60 bg-ion-surface'
  if (kind === 'error') return 'border-chip-no/60 bg-ion-surface'
  return 'border-ion-border bg-ion-surface'
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const push = useCallback((t: Omit<Toast, 'id'>) => {
    const toast: Toast = { ...t, id: makeId() }
    setToasts((prev) => [toast, ...prev].slice(0, 5))
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== toast.id))
    }, 3800)
  }, [])

  const api = useMemo<ToastApi>(
    () => ({
      push,
      success: (title, description) => push({ kind: 'success', title, description }),
      error: (title, description) => push({ kind: 'error', title, description }),
      info: (title, description) => push({ kind: 'info', title, description }),
    }),
    [push],
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        className="fixed right-4 top-4 z-50 flex w-[360px] max-w-[calc(100vw-2rem)] flex-col gap-2"
        aria-live="polite"
        aria-relevant="additions removals"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={[
              'rounded-md border px-3 py-2 text-sm shadow-lg',
              'text-ion-text',
              kindStyles(t.kind),
            ].join(' ')}
            role="status"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="font-semibold">{t.title}</div>
                {t.description ? (
                  <div className="mt-0.5 text-ion-muted">{t.description}</div>
                ) : null}
              </div>
              <button
                type="button"
                className="rounded px-1 text-ion-muted hover:text-ion-text focus-visible:shadow-focus"
                aria-label="Dismiss toast"
                onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
              >
                <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M5.3 5.3a1 1 0 0 1 1.4 0L10 8.6l3.3-3.3a1 1 0 1 1 1.4 1.4L11.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4L10 11.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L8.6 10 5.3 6.7a1 1 0 0 1 0-1.4Z"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

