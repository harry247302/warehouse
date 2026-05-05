import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { cn } from '../lib/cn'
import { useAppStore } from '../store/appStore'
import { navItems } from './nav'
import { ChevronLeft, PanelsTopLeft } from 'lucide-react'

export function Sidebar() {
  const collapsed = useAppStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)

  return (
    <motion.aside
      className={cn(
        'sticky top-4 hidden h-[calc(100vh-2rem)] shrink-0 md:block',
        'rounded-2xl border border-app bg-card',
        'shadow-[0_20px_55px_-40px_rgba(0,0,0,0.75)]',
      )}
      animate={{ width: collapsed ? 76 : 264 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-app p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgb(var(--primary)/0.14)] ring-1 ring-[rgb(var(--primary)/0.25)]">
              <PanelsTopLeft className="h-5 w-5 text-[rgb(var(--primary))]" />
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold tracking-tight">Warehouse CRM</div>
                <div className="truncate text-xs text-muted">Ops dashboard</div>
              </div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={toggleSidebar}
            className={cn(
              'grid h-9 w-9 place-items-center rounded-2xl border border-app bg-white/0',
              'text-muted transition hover:bg-white/5 hover:text-fg',
            )}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronLeft className="h-4 w-4" />
            </motion.div>
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition',
                  'text-muted hover:bg-white/5 hover:text-fg',
                  isActive
                    ? 'bg-white/6 text-fg ring-1 ring-inset ring-white/10'
                    : '',
                )
              }
            >
              <div className="grid h-9 w-9 place-items-center rounded-2xl bg-white/0 ring-1 ring-inset ring-white/8 transition group-hover:bg-white/5">
                <Icon className="h-4 w-4" />
              </div>
              {!collapsed ? <span className="truncate">{label}</span> : null}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-app p-4">
          {!collapsed ? (
            <div className="rounded-2xl bg-white/3 p-3 ring-1 ring-inset ring-white/8">
              <div className="text-xs font-medium text-muted">Tip</div>
              <div className="mt-1 text-sm">
                Use the warehouse filter in Inventory to scope stock views.
              </div>
            </div>
          ) : (
            <div className="grid place-items-center rounded-2xl bg-white/3 p-3 ring-1 ring-inset ring-white/8">
              <span className="text-xs text-muted">Tip</span>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  )
}

