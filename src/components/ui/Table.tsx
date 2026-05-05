import { cn } from '../../lib/cn'

export function Table({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-app', className)}>
      <div className="overflow-auto">
        <table className="min-w-full text-left text-sm">{children}</table>
      </div>
    </div>
  )
}

export function THead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="sticky top-0 z-10 bg-[rgb(var(--card))]">
      <tr className="border-b border-app">{children}</tr>
    </thead>
  )
}

export function TH({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <th className={cn('px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted', className)}>
      {children}
    </th>
  )
}

export function TBody({ children }: { children: React.ReactNode }) {
  return <tbody className="divide-y divide-[rgb(var(--border)/0.7)]">{children}</tbody>
}

export function TR({
  className,
  children,
  onClick,
}: {
  className?: string
  children: React.ReactNode
  onClick?: () => void
}) {
  return (
    <tr
      className={cn(
        'transition hover:bg-white/3',
        onClick ? 'cursor-pointer' : '',
        className,
      )}
      onClick={onClick}
    >
      {children}
    </tr>
  )
}

export function TD({ className, children }: { className?: string; children: React.ReactNode }) {
  return <td className={cn('px-4 py-3 align-middle', className)}>{children}</td>
}

