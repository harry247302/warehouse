import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/cn'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset',
  {
    variants: {
      tone: {
        default: 'bg-white/5 text-fg ring-white/10',
        success: 'bg-[rgb(var(--success)/0.12)] text-[rgb(var(--success))] ring-[rgb(var(--success)/0.35)]',
        warning: 'bg-[rgb(var(--warning)/0.12)] text-[rgb(var(--warning))] ring-[rgb(var(--warning)/0.35)]',
        error: 'bg-[rgb(var(--error)/0.12)] text-[rgb(var(--error))] ring-[rgb(var(--error)/0.35)]',
        info: 'bg-[rgb(var(--primary)/0.12)] text-[rgb(var(--primary))] ring-[rgb(var(--primary)/0.35)]',
      },
    },
    defaultVariants: {
      tone: 'default',
    },
  },
)

export type BadgeProps = {
  className?: string
  tone?: VariantProps<typeof badgeVariants>['tone']
  children: React.ReactNode
}

export function Badge({ className, tone, children }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)}>{children}</span>
}

