import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn, formatCurrency, formatDuration, formatRelativeDate } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Course } from '@/types'
import sellerApiService from '../services/api'
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Edit,
    Trash2,
    Eye,
    Copy,
    Star,
    Users,
    DollarSign,
    Clock,
    PlayCircle,
    FileText,
    Settings,
    BarChart3,
    Calendar,
    Globe,
    BookOpen,
    Archive,
    AlertCircle,
    CheckCircle,
    Loader2
} from 'lucide-react'

// Demo courses data fallback - will be replaced with API data
const fallbackCoursesData: Course[] = [
    {
        id: '1',
        title: 'Complete React Developer Course',
        subtitle: 'Master React.js with Redux, Hooks, Context API, and Next.js',
        description: 'Comprehensive React course covering all modern features and best practices. Build 12+ real-world projects.',
        slug: 'complete-react-course',
        language: 'en',
        level: 'Intermediate',
        duration_minutes: 2400,
        thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
        status: 'published',
        instructor_id: '1',
        price: 89.99,
        rating: 4.8,
        total_ratings: 1543,
        total_students: 4523,
        total_revenue: 40707.77,
        created_at: '2024-01-15',
        updated_at: '2024-01-20'
    },
    {
        id: '2',
        title: 'Python for Data Science',
        subtitle: 'Complete Python bootcamp for data analysis and machine learning',
        description: 'Learn Python programming specifically for data science applications including Pandas, NumPy, and scikit-learn.',
        slug: 'python-data-science',
        language: 'en',
        level: 'Beginner',
        duration_minutes: 3600,
        thumbnail_url: 'https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400',
        status: 'published',
        instructor_id: '1',
        price: 94.99,
        rating: 4.7,
        total_ratings: 892,
        total_students: 2845,
        total_revenue: 27023.55,
        created_at: '2024-01-10',
        updated_at: '2024-01-18'
    },
    {
        id: '3',
        title: 'Advanced JavaScript Patterns',
        subtitle: 'Deep dive into modern JavaScript design patterns and best practices',
        description: 'Master advanced JavaScript concepts including closures, prototypes, and asynchronous programming.',
        slug: 'advanced-js-patterns',
        language: 'en',
        level: 'Advanced',
        duration_minutes: 1800,
        thumbnail_url: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400',
        status: 'draft',
        instructor_id: '1',
        price: 79.99,
        created_at: '2024-01-22',
        updated_at: '2024-01-22'
    },
    {
        id: '4',
        title: 'UI/UX Design Fundamentals',
        subtitle: 'Learn the principles of user interface and user experience design',
        description: 'Complete guide to UI/UX design principles, wireframing, prototyping, and design systems.',
        slug: 'ui-ux-design-fundamentals',
        language: 'en',
        level: 'Beginner',
        duration_minutes: 2100,
        thumbnail_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
        status: 'published',
        instructor_id: '1',
        price: 74.99,
        rating: 4.9,
        total_ratings: 234,
        total_students: 1834,
        total_revenue: 13754.66,
        created_at: '2024-01-08',
        updated_at: '2024-01-16'
    },
    {
        id: '5',
        title: 'Node.js Backend Development',
        subtitle: 'Build scalable APIs and microservices with Node.js',
        description: 'Learn to build robust backend systems with Node.js, Express, databases, and authentication.',
        slug: 'nodejs-backend-development',
        language: 'en',
        level: 'Intermediate',
        duration_minutes: 2700,
        thumbnail_url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400',
        status: 'archived',
        instructor_id: '1',
        price: 99.99,
        rating: 4.6,
        total_ratings: 456,
        total_students: 1234,
        total_revenue: 12338.66,
        created_at: '2023-12-01',
        updated_at: '2023-12-15'
    },
    {
        id: '6',
        title: 'Machine Learning Basics',
        subtitle: 'Introduction to machine learning with Python and scikit-learn',
        description: 'Start your ML journey with hands-on projects and real-world applications.',
        slug: 'machine-learning-basics',
        language: 'en',
        level: 'Intermediate',
        duration_minutes: 4200,
        thumbnail_url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
        status: 'draft',
        instructor_id: '1',
        price: 119.99,
        created_at: '2024-01-25',
        updated_at: '2024-01-25'
    }
]

export function CoursesPage() {
    const [searchQuery, setSearchQuery] = React.useState('')
    const [statusFilter, setStatusFilter] = React.useState<'all' | 'published' | 'draft' | 'archived'>('all')
    const [sortBy, setSortBy] = React.useState<'newest' | 'oldest' | 'students' | 'revenue' | 'rating'>('newest')
    const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid')

    // API integration state
    const [courses, setCourses] = useState<Course[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    // Fetch courses from API
    useEffect(() => {
        const fetchCourses = async () => {
            setIsLoading(true)
            setError('')

            try {
                const result = await sellerApiService.getCourses()

                if (result.data?.courses) {
                    setCourses(result.data.courses)
                } else if (result.error) {
                    setError(result.error)
                    // Use fallback data on error
                    setCourses(fallbackCoursesData)
                } else {
                    // Use fallback data if no courses returned
                    setCourses(fallbackCoursesData)
                }
            } catch (error) {
                setError('Failed to load courses')
                setCourses(fallbackCoursesData)
            } finally {
                setIsLoading(false)
            }
        }

        fetchCourses()
    }, [])

    // Filter and sort courses
    const filteredCourses = React.useMemo(() => {
        let filtered = courses

        // Search filter
        if (searchQuery) {
            filtered = filtered.filter(course =>
                course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.subtitle?.toLowerCase().includes(searchQuery.toLowerCase())
            )
        }

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter(course => course.status === statusFilter)
        }

        // Sort
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'newest':
                    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                case 'oldest':
                    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
                case 'students':
                    return (b.total_students || 0) - (a.total_students || 0)
                case 'revenue':
                    return (b.total_revenue || 0) - (a.total_revenue || 0)
                case 'rating':
                    return (b.rating || 0) - (a.rating || 0)
                default:
                    return 0
            }
        })

        return filtered
    }, [searchQuery, statusFilter, sortBy])

    const handleCreateCourse = () => {
        navigate('/courses/new')
    }

    const handleCourseAction = (courseId: string, action: string) => {
        switch (action) {
            case 'edit':
                navigate(`/courses/${courseId}/edit`)
                break
            case 'view':
                navigate(`/courses/${courseId}`)
                break
            case 'delete':
                if (window.confirm('Are you sure you want to delete this course?')) {
                    deleteCourse(courseId)
                }
                break
            default:
                console.log(`${action} course:`, courseId)
        }
    }

    const deleteCourse = async (courseId: string) => {
        try {
            const result = await sellerApiService.deleteCourse(courseId)
            if (result.data) {
                setCourses(prev => prev.filter(course => course.id !== courseId))
                alert('Course deleted successfully')
            } else {
                alert('Failed to delete course: ' + (result.error || 'Unknown error'))
            }
        } catch (error) {
            alert('Failed to delete course: ' + (error instanceof Error ? error.message : 'Network error'))
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'published':
                return 'success'
            case 'draft':
                return 'warning'
            case 'archived':
                return 'error'
            default:
                return 'default'
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'published':
                return CheckCircle
            case 'draft':
                return AlertCircle
            case 'archived':
                return Archive
            default:
                return FileText
        }
    }

    const stats = {
        total: courses.length,
        published: courses.filter(c => c.status === 'published').length,
        draft: courses.filter(c => c.status === 'draft').length,
        archived: courses.filter(c => c.status === 'archived').length
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            My Courses
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Manage your course content, track performance, and engage with students
                        </p>
                    </div>

                    <Button variant="primary" className="gap-2" onClick={handleCreateCourse}>
                        <Plus className="w-4 h-4" />
                        Create New Course
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Courses</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
                            </div>
                            <BookOpen className="w-8 h-8 text-blue-500" />
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Published</p>
                                <p className="text-2xl font-bold text-green-600">{stats.published}</p>
                            </div>
                            <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Draft</p>
                                <p className="text-2xl font-bold text-yellow-600">{stats.draft}</p>
                            </div>
                            <AlertCircle className="w-8 h-8 text-yellow-500" />
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Archived</p>
                                <p className="text-2xl font-bold text-red-600">{stats.archived}</p>
                            </div>
                            <Archive className="w-8 h-8 text-red-500" />
                        </div>
                    </Card>
                </div>

                {/* Filters and Controls */}
                <Card className="p-6 mb-6">
                    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                        {/* Search and Filters */}
                        <div className="flex flex-col sm:flex-row gap-4 flex-1">
                            <div className="w-full sm:w-96">
                                <Input
                                    type="search"
                                    placeholder="Search courses..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    icon={<Search className="h-4 w-4" />}
                                />
                            </div>

                            <div className="flex gap-2">
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value as any)}
                                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                >
                                    <option value="all">All Status</option>
                                    <option value="published">Published</option>
                                    <option value="draft">Draft</option>
                                    <option value="archived">Archived</option>
                                </select>

                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as any)}
                                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="oldest">Oldest First</option>
                                    <option value="students">Most Students</option>
                                    <option value="revenue">Highest Revenue</option>
                                    <option value="rating">Highest Rated</option>
                                </select>
                            </div>
                        </div>

                        {/* View Toggle */}
                        <div className="flex items-center gap-2">
                            <Button
                                variant={viewMode === 'grid' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setViewMode('grid')}
                            >
                                Grid
                            </Button>
                            <Button
                                variant={viewMode === 'list' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setViewMode('list')}
                            >
                                List
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Error Message */}
                {error && (
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                        <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                            {error}. Showing demo courses instead.
                        </p>
                    </div>
                )}

                {/* Courses Grid/List */}
                {isLoading ? (
                    <Card className="p-12 text-center">
                        <Loader2 className="w-16 h-16 animate-spin text-primary-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                            Loading your courses...
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Please wait while we fetch your courses
                        </p>
                    </Card>
                ) : filteredCourses.length === 0 ? (
                    <Card className="p-12 text-center">
                        <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                            No courses found
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            {searchQuery ? 'Try adjusting your search criteria' : 'Create your first course to get started'}
                        </p>
                        <Button variant="primary" className="gap-2">
                            <Plus className="w-4 h-4" />
                            Create Your First Course
                        </Button>
                    </Card>
                ) : (
                    <div className={cn(
                        viewMode === 'grid'
                            ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-6'
                            : 'space-y-4'
                    )}>
                        {filteredCourses.map(course => {
                            const StatusIcon = getStatusIcon(course.status)

                            if (viewMode === 'list') {
                                return (
                                    <Card key={course.id} className="p-6 hover:shadow-md transition-shadow">
                                        <div className="flex items-start gap-4">
                                            <div className="w-24 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                                                {course.thumbnail_url ? (
                                                    <img
                                                        src={course.thumbnail_url}
                                                        alt={course.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <BookOpen className="w-6 h-6 text-gray-400" />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between mb-2">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                                                                {course.title}
                                                            </h3>
                                                            <Badge
                                                                variant={getStatusColor(course.status) as any}
                                                                size="sm"
                                                                className="gap-1"
                                                            >
                                                                <StatusIcon className="w-3 h-3" />
                                                                {course.status}
                                                            </Badge>
                                                        </div>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">
                                                            {course.subtitle}
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleCourseAction(course.id, 'edit')}
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleCourseAction(course.id, 'view')}
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-3">
                                                    {course.total_students !== undefined && (
                                                        <div className="flex items-center gap-1">
                                                            <Users className="w-4 h-4" />
                                                            <span>{course.total_students.toLocaleString()} students</span>
                                                        </div>
                                                    )}
                                                    {course.rating && (
                                                        <div className="flex items-center gap-1">
                                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                            <span>{course.rating} ({course.total_ratings})</span>
                                                        </div>
                                                    )}
                                                    {course.total_revenue && (
                                                        <div className="flex items-center gap-1">
                                                            <DollarSign className="w-4 h-4" />
                                                            <span>{formatCurrency(course.total_revenue)}</span>
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        <span>{formatDuration(course.duration_minutes || 0)}</span>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-gray-500">
                                                        Updated {formatRelativeDate(course.updated_at)}
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <Button variant="ghost" size="sm" className="gap-1">
                                                            <Eye className="w-4 h-4" />
                                                            View
                                                        </Button>
                                                        <Button variant="ghost" size="sm" className="gap-1">
                                                            <Edit className="w-4 h-4" />
                                                            Edit
                                                        </Button>
                                                        <Button variant="ghost" size="sm" className="gap-1">
                                                            <BarChart3 className="w-4 h-4" />
                                                            Analytics
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                )
                            }

                            // Grid view
                            return (
                                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                                    <div className="aspect-video relative bg-gray-200 dark:bg-gray-700">
                                        {course.thumbnail_url ? (
                                            <img
                                                src={course.thumbnail_url}
                                                alt={course.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <BookOpen className="w-12 h-12 text-gray-400" />
                                            </div>
                                        )}

                                        <div className="absolute top-3 left-3">
                                            <Badge
                                                variant={getStatusColor(course.status) as any}
                                                size="sm"
                                                className="gap-1"
                                            >
                                                <StatusIcon className="w-3 h-3" />
                                                {course.status}
                                            </Badge>
                                        </div>

                                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="bg-white/80 backdrop-blur-sm hover:bg-white"
                                                onClick={() => handleCourseAction(course.id, 'edit')}
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="bg-white/80 backdrop-blur-sm hover:bg-white"
                                                onClick={() => handleCourseAction(course.id, 'view')}
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                                            {course.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                                            {course.subtitle}
                                        </p>

                                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                            <Badge variant="outline" size="sm">
                                                {course.level}
                                            </Badge>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                <span>{formatDuration(course.duration_minutes || 0)}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Globe className="w-3 h-3" />
                                                <span>{course.language.toUpperCase()}</span>
                                            </div>
                                        </div>

                                        {course.status === 'published' && (
                                            <div className="flex items-center justify-between text-sm mb-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-1">
                                                        <Users className="w-4 h-4" />
                                                        <span>{course.total_students?.toLocaleString() || 0}</span>
                                                    </div>
                                                    {course.rating && (
                                                        <div className="flex items-center gap-1">
                                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                            <span>{course.rating}</span>
                                                        </div>
                                                    )}
                                                </div>
                                                {course.total_revenue && (
                                                    <div className="font-semibold text-green-600">
                                                        {formatCurrency(course.total_revenue)}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                fullWidth
                                                className="gap-1"
                                                onClick={() => handleCourseAction(course.id, 'edit')}
                                            >
                                                <Edit className="w-4 h-4" />
                                                Edit
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="gap-1"
                                                onClick={() => handleCourseAction(course.id, 'view')}
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="gap-1"
                                                onClick={() => handleCourseAction(course.id, 'analytics')}
                                            >
                                                <BarChart3 className="w-4 h-4" />
                                            </Button>
                                        </div>

                                        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500">
                                            Updated {formatRelativeDate(course.updated_at)}
                                        </div>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}
