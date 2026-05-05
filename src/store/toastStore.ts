import { create } from 'zustand'

export type ToastTone = 'info' | 'success' | 'warning' | 'error'

export type Toast = {
  id: string
  title: string
  message?: string
  tone?: ToastTone
  createdAt: number
}

type ToastState = {
  toasts: Toast[]
  push: (toast: Omit<Toast, 'id' | 'createdAt'>) => void
  remove: (id: string) => void
  clear: () => void
}

const genId = () => Math.random().toString(16).slice(2) + Date.now().toString(16)

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (toast) =>
    set((s) => ({
      toasts: [
        { ...toast, id: genId(), createdAt: Date.now(), tone: toast.tone ?? 'info' },
        ...s.toasts,
      ].slice(0, 4),
    })),
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  clear: () => set({ toasts: [] }),
}))

