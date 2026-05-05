import { Bell, Search, SunMoon, User } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { cn } from '../lib/cn'
import { navItems } from './nav'
import { useAppStore } from '../store/appStore'
import { useToastStore } from '../store/toastStore'
import { useAuthStore } from '../store/authStore'

export function TopNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const pushToast = useToastStore((s) => s.push)
  const theme = useAppStore((s) => s.theme)
  const toggleTheme = useAppStore((s) => s.toggleTheme)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  const [q, setQ] = useState('')

  const active = useMemo(() => {
    const match =
      navItems.find((n) => n.to !== '/' && location.pathname.startsWith(n.to)) ??
      navItems.find((n) => n.to === '/')
    return match?.label ?? 'Dashboard'
  }, [location.pathname])

  const shortcuts = useMemo(
    () =>
      navItems.map((n) => ({
        label: n.label,
        to: n.to,
      })),
    [],
  )

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const hit = shortcuts.find((s) => s.label.toLowerCase().includes(q.toLowerCase().trim()))
    if (hit) {
      navigate(hit.to)
      pushToast({ tone: 'info', title: `Navigated to ${hit.label}` })
    } else {
      pushToast({ tone: 'warning', title: 'No match', message: 'Try: Inventory, Orders, Products…' })
    }
  }

  return (
    <header
      className={cn(
        'sticky top-4 z-40',
        'rounded-2xl border border-app bg-card',
        'shadow-[0_18px_50px_-40px_rgba(0,0,0,0.75)]',
      )}
    >
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <div className="text-xs font-medium text-muted">Warehouse</div>
          <div className="truncate text-base font-semibold tracking-tight">{active}</div>
        </div>

        <form onSubmit={onSubmit} className="hidden min-w-0 flex-1 items-center md:flex">
          <div className="relative mx-auto w-full max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search pages… (try “inventory”)"
              className="pl-10"
            />
          </div>
        </form>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            onClick={() =>
              pushToast({
                tone: 'info',
                title: 'Notifications',
                message: 'No new alerts (demo).',
              })
            }
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <SunMoon className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => {
              logout()
              pushToast({
                tone: 'info',
                title: 'Signed out',
                message: user?.email ? `Bye, ${user.email}` : 'You have been signed out.',
              })
              navigate('/login')
            }}
            aria-label="User profile"
          >
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}

