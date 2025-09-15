import React from 'react'
import { cn, getInitials, getRandomColor } from '@/lib/utils'
import { User } from 'lucide-react'

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    src?: string
    alt?: string
    name?: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    fallbackColor?: string
    showFallback?: boolean
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
    ({
        className,
        src,
        alt,
        name,
        size = 'md',
        fallbackColor,
        showFallback = true,
        ...props
    }, ref) => {
        const [imageError, setImageError] = React.useState(false)
        const [imageLoaded, setImageLoaded] = React.useState(false)

        const sizeClasses = {
            xs: 'h-6 w-6 text-xs',
            sm: 'h-8 w-8 text-sm',
            md: 'h-10 w-10 text-base',
            lg: 'h-12 w-12 text-lg',
            xl: 'h-16 w-16 text-xl',
            '2xl': 'h-20 w-20 text-2xl',
        }

        const iconSizes = {
            xs: 'h-3 w-3',
            sm: 'h-4 w-4',
            md: 'h-5 w-5',
            lg: 'h-6 w-6',
            xl: 'h-8 w-8',
            '2xl': 'h-10 w-10',
        }

        const baseStyles = cn(
            'relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800',
            sizeClasses[size],
            className
        )

        const handleImageError = () => {
            setImageError(true)
        }

        const handleImageLoad = () => {
            setImageLoaded(true)
        }

        const shouldShowImage = src && !imageError
        const shouldShowFallback = showFallback && (!src || imageError)
        const initials = name ? getInitials(name) : ''
        const randomColor = fallbackColor || getRandomColor()

        return (
            <div
                className={baseStyles}
                ref={ref}
                {...props}
            >
                {shouldShowImage && (
                    <img
                        className={cn(
                            'h-full w-full object-cover transition-opacity duration-200',
                            imageLoaded ? 'opacity-100' : 'opacity-0'
                        )}
                        src={src}
                        alt={alt || name || 'Avatar'}
                        onError={handleImageError}
                        onLoad={handleImageLoad}
                    />
                )}

                {shouldShowFallback && (
                    <div className={cn(
                        'flex h-full w-full items-center justify-center text-white font-medium',
                        name ? randomColor : 'bg-gray-400 dark:bg-gray-600'
                    )}>
                        {initials ? (
                            <span className="uppercase">{initials}</span>
                        ) : (
                            <User className={iconSizes[size]} />
                        )}
                    </div>
                )}

                {!imageLoaded && shouldShowImage && (
                    <div className={cn(
                        'absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800'
                    )}>
                        <div className="animate-pulse rounded-full bg-gray-300 dark:bg-gray-700 h-full w-full" />
                    </div>
                )}
            </div>
        )
    }
)

Avatar.displayName = 'Avatar'

const AvatarGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & {
    max?: number
    size?: AvatarProps['size']
}>(
    ({ className, children, max = 3, size = 'md', ...props }, ref) => {
        const childrenArray = React.Children.toArray(children)
        const visibleChildren = childrenArray.slice(0, max)
        const hiddenCount = childrenArray.length - max

        return (
            <div
                className={cn('flex items-center -space-x-2', className)}
                ref={ref}
                {...props}
            >
                {visibleChildren.map((child, index) => (
                    <div key={index} className="ring-2 ring-white dark:ring-gray-800 rounded-full">
                        {React.isValidElement(child)
                            ? React.cloneElement(child as React.ReactElement<AvatarProps>, { size })
                            : child
                        }
                    </div>
                ))}

                {hiddenCount > 0 && (
                    <div className={cn(
                        'flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 ring-2 ring-white dark:ring-gray-800 text-gray-600 dark:text-gray-400 font-medium',
                        {
                            'h-6 w-6 text-xs': size === 'xs',
                            'h-8 w-8 text-sm': size === 'sm',
                            'h-10 w-10 text-base': size === 'md',
                            'h-12 w-12 text-lg': size === 'lg',
                            'h-16 w-16 text-xl': size === 'xl',
                            'h-20 w-20 text-2xl': size === '2xl',
                        }
                    )}>
                        +{hiddenCount}
                    </div>
                )}
            </div>
        )
    }
)

AvatarGroup.displayName = 'AvatarGroup'

export { Avatar, AvatarGroup }
export type { AvatarProps }
