import React from 'react'
import { cn } from '@/lib/utils'
import { InputProps } from '@/types'
import { AlertCircle, CheckCircle } from 'lucide-react'

interface InputComponentProps extends InputProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label?: string
    icon?: React.ReactNode
    rightIcon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputComponentProps>(
    ({
        className,
        type = 'text',
        variant = 'default',
        size = 'md',
        disabled,
        required,
        error,
        helperText,
        label,
        icon,
        rightIcon,
        ...props
    }, ref) => {
        const inputId = React.useId()

        const inputStyles = cn(
            // Base styles
            'flex w-full rounded-lg border bg-white px-3 py-2 text-sm transition-all duration-200',
            'placeholder:text-gray-400 dark:placeholder:text-gray-500',
            'focus:outline-none focus:ring-2 focus:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'dark:bg-gray-800 dark:text-gray-100',

            // Size variants
            {
                'h-8 px-2 text-xs': size === 'sm',
                'h-10 px-3 text-sm': size === 'md',
                'h-12 px-4 text-base': size === 'lg',
            },

            // Icon padding
            {
                'pl-10': icon && size === 'md',
                'pl-9': icon && size === 'sm',
                'pl-12': icon && size === 'lg',
                'pr-10': rightIcon && size === 'md',
                'pr-9': rightIcon && size === 'sm',
                'pr-12': rightIcon && size === 'lg',
            },

            // Variant styles
            {
                // Default
                'border-gray-300 focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600':
                    variant === 'default',

                // Error
                'border-red-300 focus:border-red-500 focus:ring-red-500 dark:border-red-600':
                    variant === 'error' || error,

                // Success
                'border-green-300 focus:border-green-500 focus:ring-green-500 dark:border-green-600':
                    variant === 'success',
            },

            className
        )

        const iconStyles = cn(
            'absolute top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500',
            {
                'left-2 h-4 w-4': size === 'sm',
                'left-3 h-4 w-4': size === 'md',
                'left-4 h-5 w-5': size === 'lg',
            }
        )

        const rightIconStyles = cn(
            'absolute top-1/2 -translate-y-1/2',
            {
                'right-2 h-4 w-4': size === 'sm',
                'right-3 h-4 w-4': size === 'md',
                'right-4 h-5 w-5': size === 'lg',
            }
        )

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className={cn(
                            'mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300',
                            { 'text-red-700 dark:text-red-400': error }
                        )}
                    >
                        {label}
                        {required && <span className="ml-1 text-red-500">*</span>}
                    </label>
                )}

                <div className="relative">
                    {icon && (
                        <div className={iconStyles}>
                            {icon}
                        </div>
                    )}

                    <input
                        id={inputId}
                        type={type}
                        className={inputStyles}
                        ref={ref}
                        disabled={disabled}
                        required={required}
                        {...props}
                    />

                    {rightIcon && (
                        <div className={rightIconStyles}>
                            {rightIcon}
                        </div>
                    )}

                    {error && (
                        <div className={cn(rightIconStyles, 'text-red-500')}>
                            <AlertCircle className="h-4 w-4" />
                        </div>
                    )}

                    {variant === 'success' && !error && (
                        <div className={cn(rightIconStyles, 'text-green-500')}>
                            <CheckCircle className="h-4 w-4" />
                        </div>
                    )}
                </div>

                {(error || helperText) && (
                    <p className={cn(
                        'mt-1 text-xs',
                        {
                            'text-red-600 dark:text-red-400': error,
                            'text-gray-600 dark:text-gray-400': helperText && !error,
                        }
                    )}>
                        {error || helperText}
                    </p>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'

export { Input }
export type { InputComponentProps as InputProps }
