import React from 'react'
import { cn, formatCurrency, formatNumber, calculateGrowth } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Course, Analytics } from '@/types'
import { useAuth } from '@/components/auth/AuthProvider'
import sellerApiService from '@/services/api'
import {
    DollarSign,
    Users,
    BookOpen,
    Star,
    Plus,
    Eye,
    MessageCircle,
    ArrowUpRight,
    ArrowDownRight,
    Edit,
    BarChart3,
    CheckCircle
} from 'lucide-react'

// Demo analytics data
const analyticsData: Analytics = {
    overview: {
        total_students: 12847,
        total_revenue: 89423.50,
        total_courses: 8,
        average_rating: 4.7
    },
    revenue: {
        this_month: 8943.50,
        last_month: 7234.20,
        this_year: 89423.50,
        last_year: 62341.30
    },
    students: {
        new_this_month: 341,
        total_active: 8934,
        completion_rate: 73
    },
    courses: {
        published: 6,
        draft: 2,
        most_popular: []
    },
    charts: {
        revenue_chart: [
            { date: '2024-01-01', amount: 5243 },
            { date: '2024-01-08', amount: 6891 },
            { date: '2024-01-15', amount: 8234 },
            { date: '2024-01-22', amount: 7456 },
            { date: '2024-01-29', amount: 8943 }
        ],
        students_chart: [
            { date: '2024-01-01', count: 234 },
            { date: '2024-01-08', count: 312 },
            { date: '2024-01-15', count: 289 },
            { date: '2024-01-22', count: 356 },
            { date: '2024-01-29', count: 341 }
        ],
        ratings_distribution: [
            { rating: 5, count: 8934 },
            { rating: 4, count: 2341 },
            { rating: 3, count: 567 },
            { rating: 2, count: 123 },
            { rating: 1, count: 45 }
        ]
    }
}

// Demo courses data
const coursesData: Course[] = [
    {
        id: '1',
        title: 'Complete React Developer Course',
        subtitle: 'Master React.js with Redux, Hooks, Context API',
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
        total_ratings: 1543,
        total_students: 4523,
        total_revenue: 40707.77,
        created_at: '2024-01-15',
        updated_at: '2024-01-20'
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
        subtitle: 'Deep dive into modern JavaScript',
        description: 'Advanced JS concepts',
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
    }
]

const recentActivity = [
    { type: 'enrollment', message: 'Sarah M. enrolled in React Course', time: '5 minutes ago', icon: Users },
    { type: 'review', message: 'New 5-star review on Python course', time: '1 hour ago', icon: Star },
    { type: 'revenue', message: 'Payment of $89.99 received', time: '2 hours ago', icon: DollarSign },
    { type: 'question', message: 'New Q&A question in React course', time: '3 hours ago', icon: MessageCircle },
    { type: 'completion', message: 'John D. completed Python course', time: '5 hours ago', icon: CheckCircle }
]

const topStudents = [
    { id: '1', name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100', courses: 3, progress: 85, lastActive: '2 hours ago' },
    { id: '2', name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', courses: 2, progress: 92, lastActive: '1 day ago' },
    { id: '3', name: 'Emily Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', courses: 4, progress: 78, lastActive: '3 hours ago' },
    { id: '4', name: 'David Wilson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100', courses: 1, progress: 65, lastActive: '1 hour ago' }
]

export function DashboardPage() {
    const { isAuthenticated } = useAuth()
    const [,] = React.useState<'week' | 'month' | 'year'>('month')
    const [,] = React.useState<'overview' | 'courses' | 'students' | 'analytics'>('overview')
    const [dashboardStats, setDashboardStats] = React.useState<any>(null)
    const [isLoading, setIsLoading] = React.useState(true)
    const [, setError] = React.useState<string | null>(null)

    // Fetch dashboard stats on component mount
    React.useEffect(() => {
        if (!isAuthenticated) return

        const fetchDashboardStats = async () => {
            try {
                setIsLoading(true)
                const response = await sellerApiService.getDashboardStats()

                if (response.data) {
                    setDashboardStats(response.data)
                } else {
                    setError('Failed to fetch dashboard stats')
                    // Fallback to demo data
                    setDashboardStats({
                        totalCourses: analyticsData.overview.total_courses,
                        publishedCourses: 6,
                        totalStudents: analyticsData.overview.total_students,
                        totalRevenue: analyticsData.overview.total_revenue,
                        averageRating: analyticsData.overview.average_rating,
                        recentEnrollments: [],
                        coursesData: []
                    })
                }
            } catch (error) {
                console.error('Error fetching dashboard stats:', error)
                setError('Failed to fetch dashboard stats')
                // Fallback to demo data
                setDashboardStats({
                    totalCourses: analyticsData.overview.total_courses,
                    publishedCourses: 6,
                    totalStudents: analyticsData.overview.total_students,
                    totalRevenue: analyticsData.overview.total_revenue,
                    averageRating: analyticsData.overview.average_rating,
                    recentEnrollments: [],
                    coursesData: []
                })
            } finally {
                setIsLoading(false)
            }
        }

        fetchDashboardStats()
    }, [isAuthenticated])

    const revenueGrowth = calculateGrowth(dashboardStats?.totalRevenue || 0, analyticsData.revenue.last_month)
    const studentsGrowth = calculateGrowth(dashboardStats?.totalStudents || 0, 289)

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
                    <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Instructor Dashboard
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Welcome back! Here's how your courses are performing.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm" className="gap-2">
                            <BarChart3 className="w-4 h-4" />
                            View Analytics
                        </Button>
                        <Button variant="primary" className="gap-2">
                            <Plus className="w-4 h-4" />
                            Create Course
                        </Button>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {formatCurrency(dashboardStats?.totalRevenue || 0)}
                                </p>
                                <div className="flex items-center gap-1 mt-1">
                                    {revenueGrowth > 0 ? (
                                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                                    ) : (
                                        <ArrowDownRight className="w-4 h-4 text-red-500" />
                                    )}
                                    <span className={cn(
                                        'text-sm font-medium',
                                        revenueGrowth > 0 ? 'text-green-600' : 'text-red-600'
                                    )}>
                                        {revenueGrowth > 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
                                    </span>
                                    <span className="text-sm text-gray-500">vs last month</span>
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Students</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {formatNumber(dashboardStats?.totalStudents || 0)}
                                </p>
                                <div className="flex items-center gap-1 mt-1">
                                    {studentsGrowth > 0 ? (
                                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                                    ) : (
                                        <ArrowDownRight className="w-4 h-4 text-red-500" />
                                    )}
                                    <span className={cn(
                                        'text-sm font-medium',
                                        studentsGrowth > 0 ? 'text-green-600' : 'text-red-600'
                                    )}>
                                        {studentsGrowth > 0 ? '+' : ''}{studentsGrowth.toFixed(1)}%
                                    </span>
                                    <span className="text-sm text-gray-500">vs last month</span>
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Published Courses</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {analyticsData.courses.published}
                                </p>
                                <div className="flex items-center gap-1 mt-1">
                                    <span className="text-sm text-gray-500">
                                        {analyticsData.courses.draft} in draft
                                    </span>
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-purple-600" />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Rating</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {dashboardStats?.averageRating || 0}
                                </p>
                                <div className="flex items-center gap-1 mt-1">
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm text-gray-500">
                                        from {formatNumber(analyticsData.charts.ratings_distribution.reduce((sum, r) => sum + r.count, 0))} reviews
                                    </span>
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                                <Star className="w-6 h-6 text-yellow-600" />
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Revenue Chart */}
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        Revenue Overview
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Monthly revenue trends
                                    </p>
                                </div>
                                <Button variant="outline" size="sm">
                                    View Details
                                </Button>
                            </div>

                            {/* Simple chart representation */}
                            <div className="space-y-4">
                                {analyticsData.charts.revenue_chart.map((data, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            Week {index + 1}
                                        </span>
                                        <div className="flex items-center gap-3 flex-1 max-w-xs">
                                            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                                                    style={{ width: `${(data.amount / 10000) * 100}%` }}
                                                />
                                            </div>
                                            <span className="text-sm font-medium min-w-[60px]">
                                                {formatCurrency(data.amount)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Course Performance */}
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                    Course Performance
                                </h3>
                                <Button variant="outline" size="sm">
                                    Manage Courses
                                </Button>
                            </div>

                            <div className="space-y-4">
                                {coursesData.slice(0, 3).map(course => (
                                    <div key={course.id} className="flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                        <div className="w-16 h-12 bg-gray-200 dark:bg-gray-700 rounded flex-shrink-0 overflow-hidden">
                                            {course.thumbnail_url ? (
                                                <img
                                                    src={course.thumbnail_url}
                                                    alt={course.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <BookOpen className="w-4 h-4 text-gray-400" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-medium text-gray-900 dark:text-gray-100 truncate">
                                                    {course.title}
                                                </h4>
                                                <Badge
                                                    variant={course.status === 'published' ? 'success' : 'warning'}
                                                    size="sm"
                                                >
                                                    {course.status}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                                <div className="flex items-center gap-1">
                                                    <Users className="w-3 h-3" />
                                                    <span>{course.total_students || 0} students</span>
                                                </div>
                                                {course.rating && (
                                                    <div className="flex items-center gap-1">
                                                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                                        <span>{course.rating}</span>
                                                    </div>
                                                )}
                                                {course.total_revenue && (
                                                    <div className="flex items-center gap-1">
                                                        <DollarSign className="w-3 h-3" />
                                                        <span>{formatCurrency(course.total_revenue)}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Button variant="ghost" size="sm">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm">
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Recent Activity */}
                        <Card className="p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                                Recent Activity
                            </h3>
                            <div className="space-y-4">
                                {recentActivity.map((activity, index) => {
                                    const IconComponent = activity.icon
                                    return (
                                        <div key={index} className="flex items-start gap-3">
                                            <div className={cn(
                                                'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                                                activity.type === 'enrollment' ? 'bg-blue-100 dark:bg-blue-900' :
                                                    activity.type === 'review' ? 'bg-yellow-100 dark:bg-yellow-900' :
                                                        activity.type === 'revenue' ? 'bg-green-100 dark:bg-green-900' :
                                                            activity.type === 'question' ? 'bg-purple-100 dark:bg-purple-900' :
                                                                'bg-gray-100 dark:bg-gray-800'
                                            )}>
                                                <IconComponent className={cn(
                                                    'w-4 h-4',
                                                    activity.type === 'enrollment' ? 'text-blue-600' :
                                                        activity.type === 'review' ? 'text-yellow-600' :
                                                            activity.type === 'revenue' ? 'text-green-600' :
                                                                activity.type === 'question' ? 'text-purple-600' :
                                                                    'text-gray-600'
                                                )} />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm text-gray-900 dark:text-gray-100">
                                                    {activity.message}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {activity.time}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </Card>

                        {/* Top Students */}
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                    Top Students
                                </h3>
                                <Button variant="ghost" size="sm">
                                    View All
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {topStudents.map(student => (
                                    <div key={student.id} className="flex items-center gap-3">
                                        <Avatar
                                            src={student.avatar}
                                            name={student.name}
                                            size="sm"
                                        />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                {student.name}
                                            </p>
                                            <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                                                <span>{student.courses} courses</span>
                                                <span>•</span>
                                                <span>{student.progress}% avg progress</span>
                                            </div>
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {student.lastActive}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Quick Actions */}
                        <Card className="p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                                Quick Actions
                            </h3>
                            <div className="space-y-3">
                                <Button variant="outline" fullWidth className="justify-start gap-2">
                                    <Plus className="w-4 h-4" />
                                    Create New Course
                                </Button>
                                <Button variant="outline" fullWidth className="justify-start gap-2">
                                    <MessageCircle className="w-4 h-4" />
                                    Answer Q&A
                                </Button>
                                <Button variant="outline" fullWidth className="justify-start gap-2">
                                    <BarChart3 className="w-4 h-4" />
                                    View Analytics
                                </Button>
                                <Button variant="outline" fullWidth className="justify-start gap-2">
                                    <Users className="w-4 h-4" />
                                    Manage Students
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
