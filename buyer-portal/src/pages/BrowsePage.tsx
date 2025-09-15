import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CourseCard } from '@/components/course/CourseCard'
import { Course, FilterOptions } from '@/types'
import apiService from '../services/api'
import {
    Search,
    Filter,
    Grid3X3,
    List,
    ChevronDown,
    Star,
    Clock,
    DollarSign,
    Users,
    SlidersHorizontal,
    X,
    Loader2
} from 'lucide-react'

// Demo data fallback - will be replaced with API data
const fallbackCourses: Course[] = [
    {
        id: '1',
        title: 'Complete React Developer Course',
        subtitle: 'Master React.js with Redux, Hooks, Context API, and Next.js',
        description: 'Learn React from scratch with hands-on projects and real-world applications',
        slug: 'complete-react-course',
        language: 'en',
        level: 'Intermediate',
        duration_minutes: 2400,
        thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
        promo_video_url: 'https://example.com/promo.mp4',
        status: 'published',
        instructor_id: '1',
        price: 89.99,
        rating: 4.8,
        total_ratings: 15420,
        total_students: 45230,
        created_at: '2024-01-15',
        updated_at: '2024-01-15',
        instructor: {
            id: '1',
            email: 'instructor@example.com',
            first_name: 'Sarah',
            last_name: 'Johnson',
            bio: 'Full-stack developer with 8+ years experience'
        }
    },
    {
        id: '2',
        title: 'Python for Data Science',
        subtitle: 'Complete Python bootcamp for data analysis and machine learning',
        description: 'Master Python, Pandas, NumPy, and Machine Learning algorithms',
        slug: 'python-data-science',
        language: 'en',
        level: 'Beginner',
        duration_minutes: 3600,
        thumbnail_url: 'https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400',
        status: 'published',
        instructor_id: '2',
        price: 94.99,
        rating: 4.7,
        total_ratings: 8920,
        total_students: 23450,
        created_at: '2024-01-10',
        updated_at: '2024-01-10',
        instructor: {
            id: '2',
            email: 'instructor2@example.com',
            first_name: 'Michael',
            last_name: 'Chen',
            bio: 'Data Scientist at Google'
        }
    },
    {
        id: '3',
        title: 'UI/UX Design Masterclass',
        subtitle: 'Design beautiful and functional user interfaces',
        description: 'Learn design principles, Figma, prototyping, and user research',
        slug: 'ui-ux-design-masterclass',
        language: 'en',
        level: 'Intermediate',
        duration_minutes: 1800,
        thumbnail_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
        status: 'published',
        instructor_id: '3',
        price: 79.99,
        rating: 4.9,
        total_ratings: 12340,
        total_students: 34560,
        created_at: '2024-01-12',
        updated_at: '2024-01-12',
        instructor: {
            id: '3',
            email: 'instructor3@example.com',
            first_name: 'Emily',
            last_name: 'Davis',
            bio: 'Senior UX Designer at Apple'
        }
    },
    {
        id: '4',
        title: 'Node.js Backend Development',
        subtitle: 'Build scalable APIs with Node.js and Express',
        description: 'Learn to build robust backend systems, databases, and authentication',
        slug: 'nodejs-backend-development',
        language: 'en',
        level: 'Advanced',
        duration_minutes: 2700,
        thumbnail_url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400',
        status: 'published',
        instructor_id: '4',
        price: 109.99,
        rating: 4.6,
        total_ratings: 6780,
        total_students: 18920,
        created_at: '2024-01-08',
        updated_at: '2024-01-08',
        instructor: {
            id: '4',
            email: 'instructor4@example.com',
            first_name: 'Alex',
            last_name: 'Rodriguez',
            bio: 'Senior Backend Engineer at Netflix'
        }
    },
    {
        id: '5',
        title: 'Digital Marketing Masterclass',
        subtitle: 'Complete guide to online marketing and growth',
        description: 'SEO, Social Media, PPC, Email Marketing, and Analytics',
        slug: 'digital-marketing-masterclass',
        language: 'en',
        level: 'Beginner',
        duration_minutes: 2100,
        thumbnail_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
        status: 'published',
        instructor_id: '5',
        price: 69.99,
        rating: 4.5,
        total_ratings: 9540,
        total_students: 28760,
        created_at: '2024-01-05',
        updated_at: '2024-01-05',
        instructor: {
            id: '5',
            email: 'instructor5@example.com',
            first_name: 'Lisa',
            last_name: 'Thompson',
            bio: 'Digital Marketing Director at HubSpot'
        }
    },
]

const categories = [
    'All Categories',
    'Development',
    'Business',
    'Design',
    'Marketing',
    'Data Science',
    'Photography',
    'Music',
    'Health & Fitness'
]

const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced']
const durations = ['All Durations', 'Under 3 hours', '3-6 hours', '6-12 hours', '12+ hours']
const prices = ['All Prices', 'Free', 'Paid', 'Under $50', '$50-$100', '$100+']

export function BrowsePage() {
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = React.useState('')
    const [selectedCategory, setSelectedCategory] = React.useState('All Categories')
    const [selectedLevel, setSelectedLevel] = React.useState('All Levels')
    const [selectedDuration, setSelectedDuration] = React.useState('All Durations')
    const [selectedPrice, setSelectedPrice] = React.useState('All Prices')
    const [sortBy, setSortBy] = React.useState('Most Popular')
    const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid')
    const [showFilters, setShowFilters] = React.useState(false)

    // API integration state
    const [courses, setCourses] = useState<Course[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const [filteredCourses, setFilteredCourses] = React.useState<Course[]>([])

    // Fetch courses from API
    useEffect(() => {
        const fetchCourses = async () => {
            setIsLoading(true)
            setError('')

            try {
                const result = await apiService.getCourses({
                    q: searchQuery || undefined,
                    category: selectedCategory !== 'All Categories' ? selectedCategory : undefined,
                    level: selectedLevel !== 'All Levels' ? selectedLevel : undefined
                })

                console.log("API Response:", result) // Debug log
                console.log("result.data", result.data)

                // Handle different response structures
                let coursesData = null
                if (result.data?.courses && Array.isArray(result.data.courses)) {
                    coursesData = result.data.courses
                    console.log("coursesData (array):", coursesData)
                } else if (result.data?.courses && !Array.isArray(result.data.courses)) {
                    // Handle case where API returns single course object instead of array
                    console.log("result.data.courses", result.data.courses)
                    coursesData = [result.data.courses]
                    console.log("coursesData (single converted to array):", coursesData)
                } else if (result.data && Array.isArray(result.data)) {
                    coursesData = result.data
                } else if (result.courses && Array.isArray(result.courses)) {
                    coursesData = result.courses
                } else if (result.courses && !Array.isArray(result.courses)) {
                    // Handle case where API returns single course object instead of array
                    coursesData = [result.courses]
                    console.log("coursesData (courses single converted to array):", coursesData)
                }

                if (coursesData && coursesData.length > 0) {
                    console.log("Setting courses:", coursesData)
                    console.log("First course structure:", coursesData[0])

                    // Ensure required fields are present
                    const normalizedCourses = coursesData.map(course => ({
                        ...course,
                        slug: course.slug || course.title?.toLowerCase().replace(/\s+/g, '-') || course.id,
                        level: course.level || 'Beginner',
                        language: course.language || 'en',
                        created_at: course.created_at || new Date().toISOString(),
                        updated_at: course.updated_at || new Date().toISOString(),
                        total_students: course.total_students || 0,
                        total_ratings: course.total_ratings || 0
                    }))

                    setCourses(normalizedCourses)
                } else if (result.error) {
                    setError(result.error)
                    // Use fallback data on error
                    setCourses(fallbackCourses)
                } else {
                    // Use fallback data if no courses returned
                    console.log("No courses found, using fallback data")
                    setCourses(fallbackCourses)
                }
            } catch (error) {
                setError('Failed to load courses')
                setCourses(fallbackCourses)
            } finally {
                setIsLoading(false)
            }
        }

        fetchCourses()
    }, [searchQuery, selectedCategory, selectedLevel])

    // Filter courses based on current filters
    React.useEffect(() => {
        console.log("Filtering courses. Total courses:", courses.length) // Debug log
        let filtered = courses

        // Search filter
        if (searchQuery) {
            filtered = filtered.filter(course =>
                course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.description?.toLowerCase().includes(searchQuery.toLowerCase())
            )
        }

        // Level filter
        if (selectedLevel !== 'All Levels') {
            filtered = filtered.filter(course => course.level === selectedLevel)
        }

        // Price filter
        if (selectedPrice !== 'All Prices') {
            switch (selectedPrice) {
                case 'Free':
                    filtered = filtered.filter(course => !course.price || course.price === 0)
                    break
                case 'Paid':
                    filtered = filtered.filter(course => course.price && course.price > 0)
                    break
                case 'Under $50':
                    filtered = filtered.filter(course => course.price && course.price < 50)
                    break
                case '$50-$100':
                    filtered = filtered.filter(course => course.price && course.price >= 50 && course.price <= 100)
                    break
                case '$100+':
                    filtered = filtered.filter(course => course.price && course.price > 100)
                    break
            }
        }

        // Sort courses
        switch (sortBy) {
            case 'Most Popular':
                filtered.sort((a, b) => (b.total_students || 0) - (a.total_students || 0))
                break
            case 'Highest Rated':
                filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
                break
            case 'Newest':
                filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                break
            case 'Price: Low to High':
                filtered.sort((a, b) => (a.price || 0) - (b.price || 0))
                break
            case 'Price: High to Low':
                filtered.sort((a, b) => (b.price || 0) - (a.price || 0))
                break
        }

        console.log("Filtered courses:", filtered.length) // Debug log
        setFilteredCourses(filtered)
    }, [courses, searchQuery, selectedLevel, selectedPrice, sortBy])

    const clearFilters = () => {
        setSelectedCategory('All Categories')
        setSelectedLevel('All Levels')
        setSelectedDuration('All Durations')
        setSelectedPrice('All Prices')
        setSearchQuery('')
    }

    const hasActiveFilters = selectedCategory !== 'All Categories' ||
        selectedLevel !== 'All Levels' ||
        selectedDuration !== 'All Durations' ||
        selectedPrice !== 'All Prices' ||
        searchQuery !== ''

    // Navigation handlers
    const handleCourseClick = (course: Course) => {
        navigate(`/course/${course.id}`)
    }

    const handleEnrollClick = (course: Course) => {
        // Navigate to course detail for now, later this could be instant purchase
        navigate(`/course/${course.id}`)
    }

    const handleWishlistClick = (course: Course) => {
        // TODO: Implement wishlist functionality
        console.log('Added to wishlist:', course.title)
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header Section */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                                Browse Courses
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                {filteredCourses.length} courses found
                            </p>
                        </div>

                        {/* Search */}
                        <div className="w-full lg:w-96">
                            <Input
                                type="search"
                                placeholder="Search courses..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                icon={<Search className="h-4 w-4" />}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-6">
                <div className="flex gap-6">
                    {/* Sidebar Filters */}
                    <aside className={cn(
                        'w-80 flex-shrink-0 space-y-6',
                        'hidden lg:block'
                    )}>
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                                    Filters
                                </h3>
                                {hasActiveFilters && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={clearFilters}
                                        className="text-primary-600 hover:text-primary-700"
                                    >
                                        Clear All
                                    </Button>
                                )}
                            </div>

                            <div className="space-y-6">
                                {/* Category Filter */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Category
                                    </label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    >
                                        {categories.map(category => (
                                            <option key={category} value={category}>
                                                {category}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Level Filter */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Level
                                    </label>
                                    <div className="space-y-2">
                                        {levels.map(level => (
                                            <label key={level} className="flex items-center">
                                                <input
                                                    type="radio"
                                                    name="level"
                                                    value={level}
                                                    checked={selectedLevel === level}
                                                    onChange={(e) => setSelectedLevel(e.target.value)}
                                                    className="mr-2"
                                                />
                                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                                    {level}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Filter */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Price
                                    </label>
                                    <div className="space-y-2">
                                        {prices.map(price => (
                                            <label key={price} className="flex items-center">
                                                <input
                                                    type="radio"
                                                    name="price"
                                                    value={price}
                                                    checked={selectedPrice === price}
                                                    onChange={(e) => setSelectedPrice(e.target.value)}
                                                    className="mr-2"
                                                />
                                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                                    {price}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Rating Filter */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Rating
                                    </label>
                                    <div className="space-y-2">
                                        {[4.5, 4.0, 3.5, 3.0].map(rating => (
                                            <label key={rating} className="flex items-center">
                                                <input type="checkbox" className="mr-2" />
                                                <div className="flex items-center gap-1">
                                                    <div className="flex">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={cn(
                                                                    'w-3 h-3',
                                                                    i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                                                )}
                                                            />
                                                        ))}
                                                    </div>
                                                    <span className="text-sm text-gray-700 dark:text-gray-300 ml-1">
                                                        {rating} & up
                                                    </span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Top Bar */}
                        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
                            {/* Mobile Filters Button */}
                            <Button
                                variant="outline"
                                onClick={() => setShowFilters(!showFilters)}
                                className="lg:hidden gap-2"
                            >
                                <SlidersHorizontal className="w-4 h-4" />
                                Filters
                            </Button>

                            {/* Active Filters */}
                            {hasActiveFilters && (
                                <div className="flex flex-wrap gap-2">
                                    {searchQuery && (
                                        <Badge variant="primary" className="gap-1">
                                            Search: {searchQuery}
                                            <button onClick={() => setSearchQuery('')}>
                                                <X className="w-3 h-3" />
                                            </button>
                                        </Badge>
                                    )}
                                    {selectedLevel !== 'All Levels' && (
                                        <Badge variant="primary" className="gap-1">
                                            {selectedLevel}
                                            <button onClick={() => setSelectedLevel('All Levels')}>
                                                <X className="w-3 h-3" />
                                            </button>
                                        </Badge>
                                    )}
                                    {selectedPrice !== 'All Prices' && (
                                        <Badge variant="primary" className="gap-1">
                                            {selectedPrice}
                                            <button onClick={() => setSelectedPrice('All Prices')}>
                                                <X className="w-3 h-3" />
                                            </button>
                                        </Badge>
                                    )}
                                </div>
                            )}

                            <div className="flex items-center gap-4 ml-auto">
                                {/* Sort */}
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Sort by:</span>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    >
                                        <option>Most Popular</option>
                                        <option>Highest Rated</option>
                                        <option>Newest</option>
                                        <option>Price: Low to High</option>
                                        <option>Price: High to Low</option>
                                    </select>
                                </div>

                                {/* View Toggle */}
                                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={cn(
                                            'p-2 text-sm',
                                            viewMode === 'grid'
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                        )}
                                    >
                                        <Grid3X3 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={cn(
                                            'p-2 text-sm',
                                            viewMode === 'list'
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                        )}
                                    >
                                        <List className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Results */}
                        {error && (
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                                <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                                    {error}. Showing demo courses instead.
                                </p>
                            </div>
                        )}

                        {isLoading ? (
                            <Card className="p-12 text-center">
                                <div className="max-w-md mx-auto">
                                    <Loader2 className="w-12 h-12 animate-spin text-primary-600 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        Loading courses...
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Please wait while we fetch the latest courses
                                    </p>
                                </div>
                            </Card>
                        ) : filteredCourses.length === 0 ? (
                            <Card className="p-12 text-center">
                                <div className="max-w-md mx-auto">
                                    <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        No courses found
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        Try adjusting your search criteria or filters
                                    </p>
                                    <Button onClick={clearFilters}>
                                        Clear Filters
                                    </Button>
                                </div>
                            </Card>
                        ) : (
                            <div className={cn(
                                viewMode === 'grid'
                                    ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-6'
                                    : 'space-y-4'
                            )}>
                                {filteredCourses.map(course => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        variant={viewMode === 'list' ? 'compact' : 'default'}
                                        onCardClick={handleCourseClick}
                                        onEnrollClick={handleEnrollClick}
                                        onWishlistClick={handleWishlistClick}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {filteredCourses.length > 0 && (
                            <div className="flex items-center justify-center mt-12">
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" disabled>
                                        Previous
                                    </Button>
                                    {[1, 2, 3, 4, 5].map(page => (
                                        <Button
                                            key={page}
                                            variant={page === 1 ? 'primary' : 'outline'}
                                            size="sm"
                                            className="w-10"
                                        >
                                            {page}
                                        </Button>
                                    ))}
                                    <Button variant="outline" size="sm">
                                        Next
                                    </Button>
                                </div>
                            </div>
                        )}
                    </main>
                </div>

                {/* Mobile Filters Modal */}
                {showFilters && (
                    <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowFilters(false)}>
                        <div className="fixed inset-y-0 left-0 w-80 bg-white dark:bg-gray-800 p-6 overflow-y-auto">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold">Filters</h3>
                                <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                            {/* Same filter content as sidebar */}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
