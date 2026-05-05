import { cn } from '../../lib/cn'

export function Card({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-app bg-card shadow-[0_12px_30px_-20px_rgba(0,0,0,0.7)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={cn('p-5 pb-3', className)}>{children}</div>
}

export function CardTitle({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={cn('text-sm font-medium text-muted', className)}>{children}</div>
}

export function CardValue({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={cn('mt-2 text-2xl font-semibold tracking-tight', className)}>{children}</div>
}

export function CardContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={cn('p-5 pt-0', className)}>{children}</div>
}

