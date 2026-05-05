import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/cn'

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'rounded-2xl px-4 py-2 text-sm font-medium',
    'transition-colors focus-visible:outline-none focus-visible:ring-2 ring-primary/25',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default:
          'bg-[rgb(var(--primary))] text-white shadow-sm hover:bg-[rgb(var(--primary)/0.92)]',
        secondary:
          'bg-[rgb(var(--card))] text-fg border border-app hover:bg-[rgb(var(--card)/0.85)]',
        ghost: 'text-fg hover:bg-white/5',
        destructive:
          'bg-[rgb(var(--error))] text-white shadow-sm hover:bg-[rgb(var(--error)/0.92)]',
      },
      size: {
        sm: 'h-9 px-3',
        md: 'h-10 px-4',
        lg: 'h-11 px-5',
        icon: 'h-10 w-10 px-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

