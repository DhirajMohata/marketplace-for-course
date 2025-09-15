import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline'
    size?: 'sm' | 'md' | 'lg'
    rounded?: boolean
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    ({
        className,
        variant = 'default',
        size = 'md',
        rounded = true,
        children,
        ...props
    }, ref) => {
        const baseStyles = cn(
            // Base styles
            'inline-flex items-center justify-center font-medium transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-offset-2',

            // Size variants
            {
                'px-2 py-0.5 text-xs': size === 'sm',
                'px-2.5 py-1 text-sm': size === 'md',
                'px-3 py-1.5 text-base': size === 'lg',
            },

            // Rounded variants
            {
                'rounded-full': rounded,
                'rounded-md': !rounded,
            },

            // Color variants
            {
                // Default
                'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200':
                    variant === 'default',

                // Primary
                'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200':
                    variant === 'primary',

                // Secondary
                'bg-accent-100 text-accent-800 dark:bg-accent-900 dark:text-accent-200':
                    variant === 'secondary',

                // Success
                'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                    variant === 'success',

                // Warning
                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200':
                    variant === 'warning',

                // Error
                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200':
                    variant === 'error',

                // Outline
                'border border-gray-300 bg-transparent text-gray-700 dark:border-gray-600 dark:text-gray-300':
                    variant === 'outline',
            },

            className
        )

        return (
            <div
                className={baseStyles}
                ref={ref}
                {...props}
            >
                {children}
            </div>
        )
    }
)

Badge.displayName = 'Badge'

export { Badge }
export type { BadgeProps }
