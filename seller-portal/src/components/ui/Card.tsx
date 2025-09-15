import React from 'react'
import { cn } from '@/lib/utils'
import { CardProps } from '@/types'

interface CardComponentProps extends CardProps, React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode
}

const Card = React.forwardRef<HTMLDivElement, CardComponentProps>(
    ({
        className,
        variant = 'default',
        padding = 'md',
        rounded = 'lg',
        hover = false,
        children,
        ...props
    }, ref) => {
        const baseStyles = cn(
            // Base styles
            'bg-white dark:bg-gray-800 transition-all duration-200',

            // Variant styles
            {
                // Default
                'border border-gray-200 dark:border-gray-700': variant === 'default',

                // Elevated
                'shadow-soft border border-gray-100 dark:border-gray-700/50': variant === 'elevated',

                // Outlined
                'border-2 border-gray-300 dark:border-gray-600': variant === 'outlined',

                // Glass
                'glass dark:glass-dark border': variant === 'glass',
            },

            // Padding variants
            {
                'p-0': padding === 'none',
                'p-3': padding === 'sm',
                'p-4': padding === 'md',
                'p-6': padding === 'lg',
                'p-8': padding === 'xl',
            },

            // Rounded variants
            {
                'rounded-none': rounded === 'none',
                'rounded-sm': rounded === 'sm',
                'rounded-md': rounded === 'md',
                'rounded-lg': rounded === 'lg',
                'rounded-xl': rounded === 'xl',
            },

            // Hover effects
            {
                'hover:shadow-md hover:-translate-y-1 cursor-pointer': hover,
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

Card.displayName = 'Card'

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn('flex flex-col space-y-1.5 p-6', className)}
            {...props}
        />
    )
)
CardHeader.displayName = 'CardHeader'

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h3
            ref={ref}
            className={cn('font-semibold leading-none tracking-tight', className)}
            {...props}
        />
    )
)
CardTitle.displayName = 'CardTitle'

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
    ({ className, ...props }, ref) => (
        <p
            ref={ref}
            className={cn('text-sm text-gray-600 dark:text-gray-400', className)}
            {...props}
        />
    )
)
CardDescription.displayName = 'CardDescription'

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
    )
)
CardContent.displayName = 'CardContent'

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn('flex items-center p-6 pt-0', className)}
            {...props}
        />
    )
)
CardFooter.displayName = 'CardFooter'

export {
    Card,
    CardHeader,
    CardFooter,
    CardTitle,
    CardDescription,
    CardContent
}
export type { CardComponentProps as CardProps }
