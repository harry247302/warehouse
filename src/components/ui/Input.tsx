import * as React from 'react'
import { cn } from '../../lib/cn'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'h-10 w-full rounded-2xl border border-app bg-white/5 px-3 text-sm text-fg placeholder:text-muted',
        'shadow-sm outline-none transition focus:border-[rgb(var(--primary)/0.6)] focus:ring-2 ring-primary/25',
        className,
      )}
      {...props}
    />
  )
}

