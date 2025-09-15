import React from 'react'
import { cn, formatCurrency, formatDuration } from '@/lib/utils'
import { Course } from '@/types'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Star, Clock, Users, Play, Heart, ShoppingCart } from 'lucide-react'

interface CourseCardProps {
    course: Course
    variant?: 'default' | 'compact' | 'featured'
    showInstructor?: boolean
    showProgress?: boolean
    progress?: number
    onCardClick?: (course: Course) => void
    onEnrollClick?: (course: Course) => void
    onWishlistClick?: (course: Course) => void
    className?: string
}

export function CourseCard({
    course,
    variant = 'default',
    showInstructor = true,
    showProgress = false,
    progress = 0,
    onCardClick,
    onEnrollClick,
    onWishlistClick,
    className
}: CourseCardProps) {
    const handleCardClick = () => {
        onCardClick?.(course)
    }

    const handleEnrollClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        onEnrollClick?.(course)
    }

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        onWishlistClick?.(course)
    }

    if (variant === 'compact') {
        return (
            <Card
                variant="elevated"
                hover
                className={cn('overflow-hidden cursor-pointer', className)}
                onClick={handleCardClick}
            >
                <div className="flex">
                    {/* Thumbnail */}
                    <div className="w-32 h-24 flex-shrink-0 relative overflow-hidden bg-gray-200 dark:bg-gray-700">
                        {course.thumbnail_url ? (
                            <>
                                <img
                                    src={course.thumbnail_url}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        const img = e.target as HTMLImageElement
                                        img.style.display = 'none'
                                        const fallback = img.nextSibling as HTMLElement
                                        if (fallback) fallback.style.display = 'flex'
                                    }}
                                />
                                <div className="w-full h-full hidden items-center justify-center">
                                    <Play className="w-8 h-8 text-gray-400" />
                                </div>
                            </>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <Play className="w-8 h-8 text-gray-400" />
                            </div>
                        )}
                        {course.promo_video_url && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
                                <Play className="w-6 h-6 text-white" />
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-4 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                                <h3 className="font-semibold text-sm line-clamp-2 text-gray-900 dark:text-gray-100">
                                    {course.title}
                                </h3>
                                {showInstructor && course.instructor && (
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                        {course.instructor.first_name} {course.instructor.last_name}
                                    </p>
                                )}
                            </div>
                            <button
                                onClick={handleWishlistClick}
                                className="flex-shrink-0 p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                            >
                                <Heart className="w-4 h-4 text-gray-400 hover:text-red-500" />
                            </button>
                        </div>

                        <div className="flex items-center gap-2 mt-2">
                            {course.rating && (
                                <div className="flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                    <span className="text-xs font-medium">{course.rating.toFixed(1)}</span>
                                </div>
                            )}
                            {course.duration_minutes && (
                                <div className="flex items-center gap-1 text-gray-500">
                                    <Clock className="w-3 h-3" />
                                    <span className="text-xs">{formatDuration(course.duration_minutes)}</span>
                                </div>
                            )}
                        </div>

                        {course.price && (
                            <div className="mt-2">
                                <span className="font-bold text-sm text-primary-600">
                                    {formatCurrency(course.price)}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        )
    }

    if (variant === 'featured') {
        return (
            <Card
                variant="elevated"
                hover
                className={cn('overflow-hidden cursor-pointer', className)}
                onClick={handleCardClick}
            >
                {/* Thumbnail */}
                <div className="aspect-video relative overflow-hidden bg-gray-200 dark:bg-gray-700">
                    {course.thumbnail_url ? (
                        <>
                            <img
                                src={course.thumbnail_url}
                                alt={course.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    const img = e.target as HTMLImageElement
                                    img.style.display = 'none'
                                    const fallback = img.nextSibling as HTMLElement
                                    if (fallback) fallback.style.display = 'flex'
                                }}
                            />
                            <div className="w-full h-full hidden items-center justify-center">
                                <Play className="w-12 h-12 text-gray-400" />
                            </div>
                        </>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <Play className="w-12 h-12 text-gray-400" />
                        </div>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Badge */}
                    <div className="absolute top-3 left-3">
                        <Badge variant="primary" size="sm">
                            Featured
                        </Badge>
                    </div>

                    {/* Wishlist */}
                    <button
                        onClick={handleWishlistClick}
                        className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                        <Heart className="w-4 h-4 text-white" />
                    </button>

                    {/* Play button */}
                    {course.promo_video_url && (
                        <button className="absolute inset-0 flex items-center justify-center group">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                <Play className="w-8 h-8 text-white ml-1" />
                            </div>
                        </button>
                    )}

                    {/* Bottom content */}
                    <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="font-bold text-lg text-white line-clamp-2 mb-2">
                            {course.title}
                        </h3>
                        {course.subtitle && (
                            <p className="text-sm text-gray-200 line-clamp-1">
                                {course.subtitle}
                            </p>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    {showInstructor && course.instructor && (
                        <div className="flex items-center gap-3 mb-4">
                            <Avatar
                                name={`${course.instructor.first_name} ${course.instructor.last_name}`}
                                src={course.instructor.profile_image}
                                size="sm"
                            />
                            <div>
                                <p className="font-medium text-sm">
                                    {course.instructor.first_name} {course.instructor.last_name}
                                </p>
                                <p className="text-xs text-gray-600 dark:text-gray-400">Instructor</p>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center gap-4 mb-4">
                        {course.rating && (
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-medium">{course.rating.toFixed(1)}</span>
                                {course.total_ratings && (
                                    <span className="text-gray-500">({course.total_ratings})</span>
                                )}
                            </div>
                        )}

                        {course.total_students && (
                            <div className="flex items-center gap-1 text-gray-500">
                                <Users className="w-4 h-4" />
                                <span className="text-sm">{course.total_students.toLocaleString()}</span>
                            </div>
                        )}

                        {course.duration_minutes && (
                            <div className="flex items-center gap-1 text-gray-500">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm">{formatDuration(course.duration_minutes)}</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between">
                        {course.price ? (
                            <div>
                                <span className="text-2xl font-bold text-primary-600">
                                    {formatCurrency(course.price)}
                                </span>
                            </div>
                        ) : (
                            <Badge variant="success">Free</Badge>
                        )}

                        <Button
                            variant="primary"
                            onClick={handleEnrollClick}
                            className="gap-1"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            Enroll Now
                        </Button>
                    </div>
                </div>
            </Card>
        )
    }

    // Default variant
    return (
        <Card
            variant="elevated"
            hover
            className={cn('overflow-hidden cursor-pointer group', className)}
            onClick={handleCardClick}
        >
            {/* Thumbnail */}
            <div className="aspect-video relative overflow-hidden bg-gray-200 dark:bg-gray-700">
                {course.thumbnail_url ? (
                    <img
                        src={course.thumbnail_url}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Play className="w-12 h-12 text-gray-400" />
                    </div>
                )}

                {/* Level badge */}
                <div className="absolute top-2 left-2">
                    <Badge
                        variant={course.level === 'Beginner' ? 'success' : course.level === 'Advanced' ? 'error' : 'warning'}
                        size="sm"
                    >
                        {course.level}
                    </Badge>
                </div>

                {/* Wishlist button */}
                <button
                    onClick={handleWishlistClick}
                    className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                >
                    <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
                </button>

                {/* Play button overlay */}
                {course.promo_video_url && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                            <Play className="w-6 h-6 text-white ml-0.5" />
                        </div>
                    </div>
                )}

                {/* Progress bar */}
                {showProgress && progress > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                        <div
                            className="h-full bg-primary-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="font-semibold text-lg line-clamp-2 mb-2 text-gray-900 dark:text-gray-100">
                    {course.title}
                </h3>

                {course.subtitle && (
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">
                        {course.subtitle}
                    </p>
                )}

                {showInstructor && course.instructor && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        by {course.instructor.first_name} {course.instructor.last_name}
                    </p>
                )}

                <div className="flex items-center gap-3 mb-3 text-sm text-gray-500">
                    {course.rating && (
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                                {course.rating.toFixed(1)}
                            </span>
                            {course.total_ratings && (
                                <span>({course.total_ratings})</span>
                            )}
                        </div>
                    )}

                    {course.duration_minutes && (
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{formatDuration(course.duration_minutes)}</span>
                        </div>
                    )}

                    {course.total_students && (
                        <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{course.total_students.toLocaleString()}</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between">
                    {course.price ? (
                        <span className="text-xl font-bold text-primary-600">
                            {formatCurrency(course.price)}
                        </span>
                    ) : (
                        <Badge variant="success" size="sm">Free</Badge>
                    )}

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleEnrollClick}
                    >
                        Add to Cart
                    </Button>
                </div>
            </div>
        </Card>
    )
}
