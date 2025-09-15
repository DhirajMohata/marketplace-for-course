import React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CourseCard } from '@/components/course/CourseCard'
import { Course } from '@/types'
import { useAuth } from '@/components/auth/AuthProvider'
import apiService from '@/services/api'
import {
    BookOpen,
    Clock,
    TrendingUp,
    Play,
    CheckCircle,
    Search,
    Grid3X3,
    List,
    Trophy,
    Flame,
    Target
} from 'lucide-react'

// Demo data for enrolled courses (fallback)
const demoEnrolledCourses: (Course & { progress: number; lastAccessed: string; completedLessons: number; totalLessons: number })[] = [
    {
        id: '1',
        title: 'Complete React Developer Course',
        subtitle: 'Master React.js with Redux, Hooks, Context API, and Next.js',
        description: 'Learn React from scratch',
        slug: 'complete-react-course',
        language: 'en',
        level: 'Intermediate',
        duration_minutes: 2400,
        thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
        status: 'published',
        instructor_id: '1',
        price: 89.99,
        rating: 4.8,
        created_at: '2024-01-15',
        updated_at: '2024-01-15',
        instructor: {
            id: '1',
            email: 'instructor@example.com',
            first_name: 'Sarah',
            last_name: 'Johnson',
            bio: 'Full-stack developer'
        },
        progress: 65,
        lastAccessed: '2024-01-20',
        completedLessons: 13,
        totalLessons: 20
    },
    {
        id: '2',
        title: 'Python for Data Science',
        subtitle: 'Complete Python bootcamp for data analysis',
        description: 'Master Python and ML',
        slug: 'python-data-science',
        language: 'en',
        level: 'Beginner',
        duration_minutes: 3600,
        thumbnail_url: 'https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400',
        status: 'published',
        instructor_id: '2',
        price: 94.99,
        rating: 4.7,
        created_at: '2024-01-10',
        updated_at: '2024-01-10',
        instructor: {
            id: '2',
            email: 'instructor2@example.com',
            first_name: 'Michael',
            last_name: 'Chen',
            bio: 'Data Scientist'
        },
        progress: 100,
        lastAccessed: '2024-01-18',
        completedLessons: 25,
        totalLessons: 25
    },
    {
        id: '3',
        title: 'UI/UX Design Masterclass',
        subtitle: 'Design beautiful interfaces',
        description: 'Learn design principles',
        slug: 'ui-ux-design',
        language: 'en',
        level: 'Intermediate',
        duration_minutes: 1800,
        thumbnail_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
        status: 'published',
        instructor_id: '3',
        price: 79.99,
        rating: 4.9,
        created_at: '2024-01-12',
        updated_at: '2024-01-12',
        instructor: {
            id: '3',
            email: 'instructor3@example.com',
            first_name: 'Emily',
            last_name: 'Davis',
            bio: 'UX Designer'
        },
        progress: 30,
        lastAccessed: '2024-01-19',
        completedLessons: 6,
        totalLessons: 20
    }
]

const achievements = [
    { id: '1', title: 'First Course Completed', description: 'Completed your first course', icon: Trophy, earned: true, date: '2024-01-18' },
    { id: '2', title: 'Fast Learner', description: 'Completed 3 lessons in one day', icon: Flame, earned: true, date: '2024-01-19' },
    { id: '3', title: 'Consistent Learner', description: 'Learned for 7 days straight', icon: Target, earned: false },
    { id: '4', title: 'Course Collector', description: 'Enrolled in 5 courses', icon: BookOpen, earned: false }
]

const weeklyStats = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 60 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 75 },
    { day: 'Fri', minutes: 20 },
    { day: 'Sat', minutes: 90 },
    { day: 'Sun', minutes: 40 }
]

export function DashboardPage() {
    const { isAuthenticated } = useAuth()
    const [activeTab, setActiveTab] = React.useState<'all' | 'in-progress' | 'completed' | 'wishlist'>('all')
    const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid')
    const [searchQuery, setSearchQuery] = React.useState('')
    const [enrolledCourses, setEnrolledCourses] = React.useState<(Course & { progress: number; lastAccessed: string; completedLessons: number; totalLessons: number })[]>([])
    const [isLoading, setIsLoading] = React.useState(true)
    const [, setError] = React.useState<string | null>(null)

    // Fetch enrolled courses on component mount
    React.useEffect(() => {
        if (!isAuthenticated) return

        const fetchEnrollments = async () => {
            try {
                setIsLoading(true)
                const response = await apiService.getMyEnrollments()

                if (response.data && Array.isArray(response.data)) {
                    // Transform enrollment data to match expected format
                    const coursesWithProgress = response.data.map((enrollment: any) => ({
                        ...enrollment.course,
                        progress: Math.floor(Math.random() * 100), // Mock progress for now
                        lastAccessed: new Date().toISOString().split('T')[0],
                        completedLessons: Math.floor(Math.random() * 20),
                        totalLessons: 20,
                    }))
                    setEnrolledCourses(coursesWithProgress)
                } else {
                    setError('Failed to fetch enrollments')
                }
            } catch (error) {
                console.error('Error fetching enrollments:', error)
                setError('Failed to fetch enrollments')
                // Fallback to demo data for now
                setEnrolledCourses(demoEnrolledCourses)
            } finally {
                setIsLoading(false)
            }
        }

        fetchEnrollments()
    }, [isAuthenticated])

    const filteredCourses = enrolledCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())

        switch (activeTab) {
            case 'in-progress':
                return matchesSearch && course.progress > 0 && course.progress < 100
            case 'completed':
                return matchesSearch && course.progress === 100
            case 'wishlist':
                return false // No wishlist items in demo
            default:
                return matchesSearch
        }
    })

    const totalCourses = enrolledCourses.length
    const completedCourses = enrolledCourses.filter(c => c.progress === 100).length
    const inProgressCourses = enrolledCourses.filter(c => c.progress > 0 && c.progress < 100).length
    const totalMinutesLearned = enrolledCourses.reduce((total, course) =>
        total + (course.duration_minutes || 0) * (course.progress / 100), 0
    )

    const recentActivity = [
        { type: 'completed', course: 'Python for Data Science', lesson: 'Machine Learning Basics', time: '2 hours ago' },
        { type: 'started', course: 'React Developer Course', lesson: 'Advanced Hooks', time: '1 day ago' },
        { type: 'achievement', title: 'Fast Learner Badge', time: '2 days ago' },
        { type: 'enrolled', course: 'UI/UX Design Masterclass', time: '3 days ago' }
    ]

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Please log in to view your dashboard</h1>
                    <Button onClick={() => window.location.href = '/auth'}>
                        Go to Login
                    </Button>
                </div>
            </div>
        )
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">Loading your courses...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        My Learning Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Track your progress and continue your learning journey
                    </p>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Courses</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalCourses}</p>
                            </div>
                            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-primary-600" />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{completedCourses}</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In Progress</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{inProgressCourses}</p>
                            </div>
                            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                                <Clock className="w-6 h-6 text-orange-600" />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Learning Time</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {Math.round(totalMinutesLearned / 60)}h
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-purple-600" />
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Continue Learning */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                    Continue Learning
                                </h2>
                                <Button variant="outline" size="sm">
                                    View All
                                </Button>
                            </div>

                            <div className="grid gap-4">
                                {enrolledCourses.filter(c => c.progress > 0 && c.progress < 100).slice(0, 2).map(course => (
                                    <Card key={course.id} className="overflow-hidden hover:shadow-md transition-shadow">
                                        <div className="flex">
                                            <div className="w-40 h-24 relative bg-gray-200 dark:bg-gray-700 flex-shrink-0">
                                                {course.thumbnail_url ? (
                                                    <img
                                                        src={course.thumbnail_url}
                                                        alt={course.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Play className="w-8 h-8 text-gray-400" />
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                                    <Play className="w-6 h-6 text-white" />
                                                </div>
                                            </div>

                                            <div className="flex-1 p-4">
                                                <div className="flex items-start justify-between mb-2">
                                                    <div>
                                                        <h3 className="font-medium text-gray-900 dark:text-gray-100 line-clamp-1">
                                                            {course.title}
                                                        </h3>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                                            by {course.instructor?.first_name} {course.instructor?.last_name}
                                                        </p>
                                                    </div>
                                                    <Badge variant="primary" size="sm">
                                                        {course.progress}% Complete
                                                    </Badge>
                                                </div>

                                                <div className="mb-3">
                                                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                                                        <span>{course.completedLessons} of {course.totalLessons} lessons</span>
                                                        <span>{course.progress}%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                        <div
                                                            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                                                            style={{ width: `${course.progress}%` }}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                                        Last accessed: {new Date(course.lastAccessed).toLocaleDateString()}
                                                    </div>
                                                    <Button size="sm" variant="primary">
                                                        Continue
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        {/* All Courses */}
                        <div>
                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                    My Courses
                                </h2>

                                <div className="flex items-center gap-4">
                                    {/* Search */}
                                    <div className="w-64">
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                            <input
                                                type="text"
                                                placeholder="Search courses..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                            />
                                        </div>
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

                            {/* Course Tabs */}
                            <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                                {[
                                    { id: 'all', label: 'All Courses', count: totalCourses },
                                    { id: 'in-progress', label: 'In Progress', count: inProgressCourses },
                                    { id: 'completed', label: 'Completed', count: completedCourses },
                                    { id: 'wishlist', label: 'Wishlist', count: 0 }
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={cn(
                                            'flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                                            activeTab === tab.id
                                                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow'
                                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                                        )}
                                    >
                                        {tab.label} ({tab.count})
                                    </button>
                                ))}
                            </div>

                            {/* Course Grid/List */}
                            {filteredCourses.length === 0 ? (
                                <Card className="p-12 text-center">
                                    <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        No courses found
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        {activeTab === 'wishlist'
                                            ? "You haven't added any courses to your wishlist yet."
                                            : "Start your learning journey by enrolling in a course."
                                        }
                                    </p>
                                    <Button variant="primary">
                                        Browse Courses
                                    </Button>
                                </Card>
                            ) : (
                                <div className={cn(
                                    viewMode === 'grid'
                                        ? 'grid md:grid-cols-2 gap-6'
                                        : 'space-y-4'
                                )}>
                                    {filteredCourses.map(course => (
                                        <div key={course.id} className="relative">
                                            <CourseCard
                                                course={course}
                                                variant={viewMode === 'list' ? 'compact' : 'default'}
                                                showProgress={true}
                                                progress={course.progress}
                                                onCardClick={(course) => console.log('Course clicked:', course.title)}
                                                onEnrollClick={(course) => console.log('Continue clicked:', course.title)}
                                                className="h-full"
                                            />
                                            {course.progress === 100 && (
                                                <div className="absolute top-2 right-2">
                                                    <Badge variant="success" size="sm" className="gap-1">
                                                        <CheckCircle className="w-3 h-3" />
                                                        Completed
                                                    </Badge>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Learning Streak */}
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Learning Streak</h3>
                                <Flame className="w-5 h-5 text-orange-500" />
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-500 mb-1">7</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">days in a row</div>
                            </div>
                            <div className="mt-4 text-sm text-gray-600 dark:text-gray-400 text-center">
                                Keep it up! You're doing great 🔥
                            </div>
                        </Card>

                        {/* Weekly Progress */}
                        <Card className="p-6">
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">This Week</h3>
                            <div className="space-y-3">
                                {weeklyStats.map((day, index) => (
                                    <div key={day.day} className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">{day.day}</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="bg-primary-600 h-2 rounded-full"
                                                    style={{ width: `${(day.minutes / 90) * 100}%` }}
                                                />
                                            </div>
                                            <span className="text-sm font-medium w-8">{day.minutes}m</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Total this week</span>
                                    <span className="font-medium">
                                        {weeklyStats.reduce((sum, day) => sum + day.minutes, 0)}m
                                    </span>
                                </div>
                            </div>
                        </Card>

                        {/* Achievements */}
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Achievements</h3>
                                <Button variant="ghost" size="sm">
                                    View All
                                </Button>
                            </div>
                            <div className="space-y-3">
                                {achievements.slice(0, 3).map((achievement) => {
                                    const IconComponent = achievement.icon
                                    return (
                                        <div
                                            key={achievement.id}
                                            className={cn(
                                                'flex items-center gap-3 p-3 rounded-lg',
                                                achievement.earned
                                                    ? 'bg-green-50 dark:bg-green-900/20'
                                                    : 'bg-gray-50 dark:bg-gray-800'
                                            )}
                                        >
                                            <div className={cn(
                                                'w-8 h-8 rounded-full flex items-center justify-center',
                                                achievement.earned
                                                    ? 'bg-green-500 text-white'
                                                    : 'bg-gray-300 dark:bg-gray-600 text-gray-500'
                                            )}>
                                                <IconComponent className="w-4 h-4" />
                                            </div>
                                            <div className="flex-1">
                                                <div className={cn(
                                                    'text-sm font-medium',
                                                    achievement.earned
                                                        ? 'text-gray-900 dark:text-gray-100'
                                                        : 'text-gray-500 dark:text-gray-400'
                                                )}>
                                                    {achievement.title}
                                                </div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                                    {achievement.description}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </Card>

                        {/* Recent Activity */}
                        <Card className="p-6">
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent Activity</h3>
                            <div className="space-y-3">
                                {recentActivity.slice(0, 4).map((activity, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <div className={cn(
                                            'w-2 h-2 rounded-full mt-2',
                                            activity.type === 'completed' ? 'bg-green-500' :
                                                activity.type === 'started' ? 'bg-blue-500' :
                                                    activity.type === 'achievement' ? 'bg-yellow-500' :
                                                        'bg-purple-500'
                                        )} />
                                        <div className="flex-1">
                                            <div className="text-sm text-gray-900 dark:text-gray-100">
                                                {activity.type === 'completed' && `Completed "${activity.lesson}"`}
                                                {activity.type === 'started' && `Started "${activity.lesson}"`}
                                                {activity.type === 'achievement' && `Earned ${activity.title}`}
                                                {activity.type === 'enrolled' && `Enrolled in "${activity.course}"`}
                                            </div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                {activity.time}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
