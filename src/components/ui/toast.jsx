import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const ToastContext = createContext(null)
let toastCounter = 0

function getVariantClasses(variant) {
  switch (variant) {
    case 'success':
      return 'bg-gradient-to-r from-emerald-600 to-green-600 border-emerald-700'
    case 'error':
      return 'bg-gradient-to-r from-blue-700 to-blue-900 border-blue-800'
    default:
      return 'bg-gradient-to-r from-blue-600 to-emerald-600 border-blue-700'
  }
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timeoutsRef = useRef(new Map())

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
    const timeout = timeoutsRef.current.get(id)
    if (timeout) {
      clearTimeout(timeout)
      timeoutsRef.current.delete(id)
    }
  }, [])

  const toast = useCallback(
    ({ title, description, variant = 'info', duration = 3000 }) => {
      const id = ++toastCounter
      setToasts((current) => [
        ...current,
        { id, title, description, variant }
      ])

      if (duration > 0) {
        const timeout = setTimeout(() => removeToast(id), duration)
        timeoutsRef.current.set(id, timeout)
      }
    },
    [removeToast]
  )

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-3">
        {toasts.map((toastItem) => (
          <div
            key={toastItem.id}
            className={`w-80 rounded-xl border p-4 text-white shadow-xl ${getVariantClasses(toastItem.variant)}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">{toastItem.title}</p>
                {toastItem.description ? (
                  <p className="mt-1 text-sm text-white/90">{toastItem.description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => removeToast(toastItem.id)}
                className="rounded-full px-2 py-0.5 text-lg leading-none text-white/80 transition hover:text-white"
                aria-label="Close notification"
              >
                x
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
