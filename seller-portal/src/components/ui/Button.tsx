import React from 'react'
import { cn } from '@/lib/utils'
import { ButtonProps } from '@/types'
import { Loader2 } from 'lucide-react'

interface ButtonComponentProps extends ButtonProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonComponentProps>(
    ({
        className,
        variant = 'default',
        size = 'md',
        disabled,
        loading,
        fullWidth,
        children,
        ...props
    }, ref) => {
        const baseStyles = cn(
            // Base styles
            'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
            'disabled:pointer-events-none disabled:opacity-50',
            'hover:shadow-sm active:scale-[0.98]',

            // Size variants
            {
                'h-8 px-3 text-xs': size === 'sm',
                'h-10 px-4 text-sm': size === 'md',
                'h-12 px-6 text-base': size === 'lg',
                'h-14 px-8 text-lg': size === 'xl',
            },

            // Width variants
            {
                'w-full': fullWidth,
            },

            // Color variants
            {
                // Default
                'bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-500 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700':
                    variant === 'default',

                // Primary
                'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500 shadow-sm hover:shadow-md':
                    variant === 'primary',

                // Secondary
                'bg-accent-600 text-white hover:bg-accent-700 focus-visible:ring-accent-500 shadow-sm hover:shadow-md':
                    variant === 'secondary',

                // Outline
                'border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus-visible:ring-gray-500 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800':
                    variant === 'outline',

                // Ghost
                'bg-transparent text-gray-600 hover:bg-gray-100 focus-visible:ring-gray-500 dark:text-gray-400 dark:hover:bg-gray-800':
                    variant === 'ghost',

                // Destructive
                'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500 shadow-sm hover:shadow-md':
                    variant === 'destructive',
            },

            className
        )

        return (
            <button
                className={baseStyles}
                ref={ref}
                disabled={disabled || loading}
                {...props}
            >
                {loading && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                )}
                {children}
            </button>
        )
    }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonComponentProps as ButtonProps }
