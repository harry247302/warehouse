import { create } from 'zustand'

export type ThemeMode = 'dark' | 'light'

type AppState = {
  theme: ThemeMode
  sidebarCollapsed: boolean
  selectedWarehouseId: string | 'all'
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
  toggleSidebar: () => void
  setSelectedWarehouseId: (id: string | 'all') => void
}

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem('warehousecrm.theme')
  if (stored === 'light' || stored === 'dark') return stored
  return 'dark'
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: 'dark',
  sidebarCollapsed: false,
  selectedWarehouseId: 'all',
  setTheme: (theme) => {
    set({ theme })
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('warehousecrm.theme', theme)
      document.documentElement.dataset.theme = theme
    }
  },
  toggleTheme: () => {
    const next: ThemeMode = get().theme === 'dark' ? 'light' : 'dark'
    get().setTheme(next)
  },
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSelectedWarehouseId: (id) => set({ selectedWarehouseId: id }),
}))

export function initThemeFromStorage() {
  const theme = getInitialTheme()
  useAppStore.getState().setTheme(theme)
}

