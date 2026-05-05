import { AnimatePresence, motion } from 'framer-motion'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { useToastStore } from '../store/toastStore'
import { cn } from '../lib/cn'
import { X } from 'lucide-react'

const toneToBadge = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const

export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts)
  const remove = useToastStore((s) => s.remove)

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] w-[92vw] max-w-sm space-y-3">
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className={cn(
              'pointer-events-auto rounded-2xl border border-app bg-card p-4 shadow-2xl',
              'ring-1 ring-inset ring-white/8',
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Badge tone={toneToBadge[t.tone ?? 'info']}>{t.tone ?? 'info'}</Badge>
                  <div className="truncate text-sm font-semibold">{t.title}</div>
                </div>
                {t.message ? <div className="mt-2 text-sm text-muted">{t.message}</div> : null}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => remove(t.id)}
                aria-label="Dismiss toast"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

