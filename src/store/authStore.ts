import { create } from 'zustand'

export type AuthUser = {
  name: string
  email: string
}

type AuthState = {
  user: AuthUser | null
  login: (payload: { email: string; password: string }) => void
  signup: (payload: { name: string; email: string; password: string }) => void
  logout: () => void
}

const STORAGE_KEY = 'warehousecrm.auth.user'

const readStoredUser = (): AuthUser | null => {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AuthUser
    if (!parsed?.email) return null
    return parsed
  } catch {
    return null
  }
}

const persistUser = (user: AuthUser | null) => {
  if (typeof window === 'undefined') return
  if (!user) {
    window.localStorage.removeItem(STORAGE_KEY)
    return
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  login: ({ email }) => {
    const user: AuthUser = { name: 'Demo User', email }
    persistUser(user)
    set({ user })
  },
  signup: ({ name, email }) => {
    const user: AuthUser = { name, email }
    persistUser(user)
    set({ user })
  },
  logout: () => {
    persistUser(null)
    set({ user: null })
  },
}))

export function initAuthFromStorage() {
  const user = readStoredUser()
  if (user) useAuthStore.setState({ user })
}

