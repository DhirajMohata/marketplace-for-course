import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { cn, formatCurrency, formatDuration } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Course, CourseSection } from '@/types'
import { useAuth } from '@/components/auth/AuthProvider'
import apiService from '@/services/api'
import {
    Play,
    Clock,
    Users,
    Star,
    Globe,
    Award,
    Download,
    Share2,
    Heart,
    ShoppingCart,
    CheckCircle,
    Lock,
    ChevronDown,
    ChevronUp,
    MessageCircle,
    ThumbsUp,
    Calendar,
    Bookmark
} from 'lucide-react'

// Demo course data
const courseData: Course & {
    sections: CourseSection[]
    requirements: string[]
    whatYouWillLearn: string[]
    description: string
    reviews: any[]
} = {
    id: '1',
    title: 'Complete React Developer Course',
    subtitle: 'Master React.js with Redux, Hooks, Context API, and Next.js - Build 12+ Real Projects',
    description: `
    This comprehensive React course will take you from beginner to advanced developer. You'll learn modern React development including hooks, context, Redux, and Next.js while building real-world projects.

    ## What makes this course special?

    - **12+ Real Projects**: Build portfolio-worthy applications
    - **Modern React**: Learn the latest features and best practices
    - **Industry Standards**: Follow the same patterns used by top companies
    - **Career Support**: Get guidance on landing your first React job

    ## Course Structure

    The course is divided into 8 main sections, each building upon the previous one. You'll start with React fundamentals and progressively learn advanced concepts while building increasingly complex applications.

    By the end of this course, you'll have the skills and confidence to build modern React applications and land a job as a React developer.
  `,
    slug: 'complete-react-course',
    language: 'en',
    level: 'Intermediate',
    duration_minutes: 2400,
    thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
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
        bio: 'Full-stack developer with 8+ years experience at Google and Meta. Passionate about teaching modern web development.',
        profile_image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200',
        total_students: 89000,
        total_courses: 12,
        average_rating: 4.9
    },
    sections: [
        {
            id: '1',
            course_id: '1',
            title: 'React Fundamentals',
            order_index: 1,
            lessons: [
                {
                    id: '1',
                    section_id: '1',
                    title: 'Introduction to React',
                    type: 'video',
                    video_url: 'https://example.com/lesson1.mp4',
                    is_previewable: true,
                    duration_minutes: 15,
                    order_index: 1
                },
                {
                    id: '2',
                    section_id: '1',
                    title: 'Setting up the Development Environment',
                    type: 'video',
                    video_url: 'https://example.com/lesson2.mp4',
                    is_previewable: true,
                    duration_minutes: 20,
                    order_index: 2
                },
                {
                    id: '3',
                    section_id: '1',
                    title: 'Your First React Component',
                    type: 'video',
                    video_url: 'https://example.com/lesson3.mp4',
                    is_previewable: false,
                    duration_minutes: 25,
                    order_index: 3
                }
            ]
        },
        {
            id: '2',
            course_id: '1',
            title: 'Advanced React Patterns',
            order_index: 2,
            lessons: [
                {
                    id: '4',
                    section_id: '2',
                    title: 'React Hooks Deep Dive',
                    type: 'video',
                    video_url: 'https://example.com/lesson4.mp4',
                    is_previewable: false,
                    duration_minutes: 35,
                    order_index: 1
                },
                {
                    id: '5',
                    section_id: '2',
                    title: 'Context API and State Management',
                    type: 'video',
                    video_url: 'https://example.com/lesson5.mp4',
                    is_previewable: false,
                    duration_minutes: 40,
                    order_index: 2
                }
            ]
        }
    ],
    requirements: [
        'Basic JavaScript knowledge (ES6+ features)',
        'HTML and CSS fundamentals',
        'Familiarity with command line/terminal',
        'A computer with internet connection'
    ],
    whatYouWillLearn: [
        'Build modern React applications from scratch',
        'Master React Hooks and functional components',
        'Implement state management with Redux and Context',
        'Create responsive and interactive user interfaces',
        'Deploy applications to production',
        'Follow React best practices and design patterns',
        'Build 12+ real-world projects for your portfolio',
        'Prepare for React developer job interviews'
    ],
    reviews: [
        {
            id: '1',
            user: {
                name: 'John Smith',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
            },
            rating: 5,
            comment: 'Excellent course! Sarah explains everything clearly and the projects are very practical.',
            date: '2024-01-20',
            helpful: 45
        },
        {
            id: '2',
            user: {
                name: 'Emily Rodriguez',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
            },
            rating: 5,
            comment: 'Best React course I\'ve taken. The projects helped me land my first developer job!',
            date: '2024-01-18',
            helpful: 32
        },
        {
            id: '3',
            user: {
                name: 'Michael Chen',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
            },
            rating: 4,
            comment: 'Great content and well-structured. Would love to see more advanced topics.',
            date: '2024-01-15',
            helpful: 28
        }
    ]
}

export function CourseDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { isAuthenticated } = useAuth()
    const [expandedSections, setExpandedSections] = React.useState<string[]>(['1'])
    const [activeTab, setActiveTab] = React.useState<'overview' | 'curriculum' | 'instructor' | 'reviews'>('overview')
    const [isWishlisted, setIsWishlisted] = React.useState(false)
    const [isPurchasing, setIsPurchasing] = React.useState(false)
    const [purchaseSuccess, setPurchaseSuccess] = React.useState(false)

    const toggleSection = (sectionId: string) => {
        setExpandedSections(prev =>
            prev.includes(sectionId)
                ? prev.filter(id => id !== sectionId)
                : [...prev, sectionId]
        )
    }

    const totalLessons = courseData.sections.reduce((total, section) =>
        total + (section.lessons?.length || 0), 0
    )

    const previewableLessons = courseData.sections.reduce((total, section) =>
        total + (section.lessons?.filter(lesson => lesson.is_previewable).length || 0), 0
    )

    const handleBuyNow = async () => {
        if (!isAuthenticated) {
            navigate('/auth')
            return
        }

        setIsPurchasing(true)
        try {
            const response = await apiService.purchaseCourse([courseData.id])

            if (response.data) {
                setPurchaseSuccess(true)
                setTimeout(() => {
                    navigate('/dashboard')
                }, 2000)
            } else {
                alert('Purchase failed: ' + (response.error || 'Unknown error'))
            }
        } catch (error) {
            alert('Purchase failed: ' + (error instanceof Error ? error.message : 'Network error'))
        } finally {
            setIsPurchasing(false)
        }
    }

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            navigate('/auth')
            return
        }

        // TODO: Implement cart functionality
        alert('Add to cart functionality coming soon!')
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Hero Section */}
            <div className="bg-gray-900 text-white">
                <div className="container mx-auto px-4 py-12">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Course Info */}
                        <div className="lg:col-span-2 space-y-6">
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <Badge variant="success" size="sm">Bestseller</Badge>
                                    <Badge variant="outline" size="sm" className="text-white border-white/30">
                                        {courseData.level}
                                    </Badge>
                                </div>

                                <h1 className="text-3xl lg:text-4xl font-bold mb-4">
                                    {courseData.title}
                                </h1>

                                <p className="text-xl text-gray-300 mb-6">
                                    {courseData.subtitle}
                                </p>

                                <div className="flex flex-wrap items-center gap-6 text-sm">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                        <span className="font-medium">{courseData.rating}</span>
                                        <span className="text-gray-300">
                                            ({courseData.total_ratings?.toLocaleString()} ratings)
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-1 text-gray-300">
                                        <Users className="w-4 h-4" />
                                        <span>{courseData.total_students?.toLocaleString()} students</span>
                                    </div>

                                    <div className="flex items-center gap-1 text-gray-300">
                                        <Clock className="w-4 h-4" />
                                        <span>{formatDuration(courseData.duration_minutes || 0)}</span>
                                    </div>

                                    <div className="flex items-center gap-1 text-gray-300">
                                        <Globe className="w-4 h-4" />
                                        <span>English</span>
                                    </div>
                                </div>
                            </div>

                            {/* Instructor */}
                            <div className="flex items-center gap-3">
                                <span className="text-gray-300">Created by</span>
                                <div className="flex items-center gap-3">
                                    <Avatar
                                        src={courseData.instructor?.profile_image}
                                        name={`${courseData.instructor?.first_name} ${courseData.instructor?.last_name}`}
                                        size="sm"
                                    />
                                    <div>
                                        <p className="font-medium text-white">
                                            {courseData.instructor?.first_name} {courseData.instructor?.last_name}
                                        </p>
                                        <div className="flex items-center gap-1 text-sm text-gray-300">
                                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                            <span>{courseData.instructor?.average_rating} instructor rating</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* What you'll learn preview */}
                            <div className="lg:hidden">
                                <h3 className="text-lg font-semibold mb-4">What you'll learn</h3>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {courseData.whatYouWillLearn.slice(0, 4).map((item, index) => (
                                        <div key={index} className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm text-gray-300">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Video Preview & Purchase */}
                        <div className="lg:col-span-1">
                            <Card className="sticky top-6 overflow-hidden">
                                {/* Video Preview */}
                                <div className="aspect-video relative bg-gray-900">
                                    {courseData.thumbnail_url ? (
                                        <img
                                            src={courseData.thumbnail_url}
                                            alt={courseData.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Play className="w-16 h-16 text-white" />
                                        </div>
                                    )}

                                    <button className="absolute inset-0 flex items-center justify-center group">
                                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                            <Play className="w-8 h-8 text-white ml-1" />
                                        </div>
                                    </button>

                                    <div className="absolute bottom-3 left-3 text-white text-sm">
                                        Preview this course
                                    </div>
                                </div>

                                <div className="p-6 space-y-4">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                                            {formatCurrency(courseData.price || 0)}
                                        </div>
                                        <div className="text-sm text-gray-500 line-through">
                                            {formatCurrency((courseData.price || 0) * 1.5)}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        {purchaseSuccess ? (
                                            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                                <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                                                <p className="text-green-700 dark:text-green-400 font-medium">
                                                    Purchase successful! Redirecting to dashboard...
                                                </p>
                                            </div>
                                        ) : (
                                            <>
                                                <Button
                                                    fullWidth
                                                    size="lg"
                                                    variant="primary"
                                                    className="gap-2"
                                                    onClick={handleBuyNow}
                                                    disabled={isPurchasing}
                                                >
                                                    {isPurchasing ? (
                                                        <>
                                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                            Processing...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <ShoppingCart className="w-5 h-5" />
                                                            Buy Now
                                                        </>
                                                    )}
                                                </Button>

                                                <Button
                                                    fullWidth
                                                    variant="outline"
                                                    className="gap-2"
                                                    onClick={handleAddToCart}
                                                >
                                                    <Heart className={cn('w-5 h-5', isWishlisted && 'fill-red-500 text-red-500')} />
                                                    Add to Cart
                                                </Button>
                                            </>
                                        )}
                                    </div>

                                    <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                                        30-Day Money-Back Guarantee
                                    </div>

                                    {/* Course includes */}
                                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                        <h4 className="font-medium mb-3 text-gray-900 dark:text-gray-100">
                                            This course includes:
                                        </h4>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                <Clock className="w-4 h-4" />
                                                <span>{formatDuration(courseData.duration_minutes || 0)} on-demand video</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                <Download className="w-4 h-4" />
                                                <span>Downloadable resources</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                <Award className="w-4 h-4" />
                                                <span>Certificate of completion</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                <Globe className="w-4 h-4" />
                                                <span>Full lifetime access</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                                        <Button variant="ghost" size="sm" className="gap-2">
                                            <Share2 className="w-4 h-4" />
                                            Share
                                        </Button>
                                        <Button variant="ghost" size="sm" className="gap-2">
                                            <Bookmark className="w-4 h-4" />
                                            Gift
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Tabs */}
                        <div className="border-b border-gray-200 dark:border-gray-700">
                            <nav className="flex space-x-8">
                                {[
                                    { id: 'overview', label: 'Overview' },
                                    { id: 'curriculum', label: 'Curriculum' },
                                    { id: 'instructor', label: 'Instructor' },
                                    { id: 'reviews', label: 'Reviews' }
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={cn(
                                            'py-2 px-1 border-b-2 font-medium text-sm transition-colors',
                                            activeTab === tab.id
                                                ? 'border-primary-500 text-primary-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                        )}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        {/* Tab Content */}
                        {activeTab === 'overview' && (
                            <div className="space-y-8">
                                {/* What you'll learn */}
                                <Card className="p-6">
                                    <h3 className="text-xl font-semibold mb-4">What you'll learn</h3>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        {courseData.whatYouWillLearn.map((item, index) => (
                                            <div key={index} className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                                <span className="text-sm">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </Card>

                                {/* Requirements */}
                                <div>
                                    <h3 className="text-xl font-semibold mb-4">Requirements</h3>
                                    <ul className="space-y-2">
                                        {courseData.requirements.map((req, index) => (
                                            <li key={index} className="flex items-start gap-2">
                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                                                <span className="text-gray-600 dark:text-gray-400">{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Description */}
                                <div>
                                    <h3 className="text-xl font-semibold mb-4">Description</h3>
                                    <div className="prose dark:prose-invert max-w-none">
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                            {courseData.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'curriculum' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-semibold">Course Curriculum</h3>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        {courseData.sections.length} sections • {totalLessons} lectures • {formatDuration(courseData.duration_minutes || 0)}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    {courseData.sections.map(section => (
                                        <Card key={section.id} className="overflow-hidden">
                                            <button
                                                onClick={() => toggleSection(section.id)}
                                                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    {expandedSections.includes(section.id) ? (
                                                        <ChevronUp className="w-4 h-4" />
                                                    ) : (
                                                        <ChevronDown className="w-4 h-4" />
                                                    )}
                                                    <span className="font-medium">{section.title}</span>
                                                </div>
                                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                                    {section.lessons?.length} lectures
                                                </div>
                                            </button>

                                            {expandedSections.includes(section.id) && (
                                                <div className="border-t border-gray-200 dark:border-gray-700">
                                                    {section.lessons?.map(lesson => (
                                                        <div key={lesson.id} className="p-4 border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-3">
                                                                    {lesson.is_previewable ? (
                                                                        <Play className="w-4 h-4 text-primary-600" />
                                                                    ) : (
                                                                        <Lock className="w-4 h-4 text-gray-400" />
                                                                    )}
                                                                    <span className="text-sm">{lesson.title}</span>
                                                                    {lesson.is_previewable && (
                                                                        <Badge variant="outline" size="sm">Preview</Badge>
                                                                    )}
                                                                </div>
                                                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                                                    {formatDuration(lesson.duration_minutes || 0)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'instructor' && (
                            <div className="space-y-6">
                                <Card className="p-6">
                                    <div className="flex items-start gap-4">
                                        <Avatar
                                            src={courseData.instructor?.profile_image}
                                            name={`${courseData.instructor?.first_name} ${courseData.instructor?.last_name}`}
                                            size="xl"
                                        />
                                        <div className="flex-1">
                                            <h3 className="text-xl font-semibold mb-2">
                                                {courseData.instructor?.first_name} {courseData.instructor?.last_name}
                                            </h3>
                                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                                {courseData.instructor?.bio}
                                            </p>

                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-primary-600">
                                                        {courseData.instructor?.average_rating}
                                                    </div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                                        Instructor Rating
                                                    </div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-primary-600">
                                                        {courseData.instructor?.total_students?.toLocaleString()}
                                                    </div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                                        Students
                                                    </div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-primary-600">
                                                        {courseData.instructor?.total_courses}
                                                    </div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                                        Courses
                                                    </div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-primary-600">
                                                        8+
                                                    </div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                                        Years Experience
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-semibold">Student Reviews</h3>
                                    <Button variant="outline" size="sm">
                                        Write a Review
                                    </Button>
                                </div>

                                {/* Rating Summary */}
                                <Card className="p-6">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="text-center">
                                            <div className="text-4xl font-bold text-primary-600 mb-2">
                                                {courseData.rating}
                                            </div>
                                            <div className="flex items-center justify-center gap-1 mb-2">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={cn(
                                                            'w-5 h-5',
                                                            i < Math.floor(courseData.rating || 0)
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'text-gray-300'
                                                        )}
                                                    />
                                                ))}
                                            </div>
                                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                                {courseData.total_ratings?.toLocaleString()} ratings
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            {[5, 4, 3, 2, 1].map(stars => {
                                                const percentage = Math.random() * 100 // Mock data
                                                return (
                                                    <div key={stars} className="flex items-center gap-2">
                                                        <div className="flex items-center gap-1 w-16">
                                                            {[...Array(stars)].map((_, i) => (
                                                                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                                            ))}
                                                        </div>
                                                        <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                            <div
                                                                className="bg-yellow-400 h-2 rounded-full"
                                                                style={{ width: `${percentage}%` }}
                                                            />
                                                        </div>
                                                        <div className="text-sm text-gray-600 dark:text-gray-400 w-12">
                                                            {percentage.toFixed(0)}%
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </Card>

                                {/* Individual Reviews */}
                                <div className="space-y-4">
                                    {courseData.reviews.map(review => (
                                        <Card key={review.id} className="p-6">
                                            <div className="flex items-start gap-4">
                                                <Avatar
                                                    src={review.user.avatar}
                                                    name={review.user.name}
                                                    size="md"
                                                />
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span className="font-medium">{review.user.name}</span>
                                                        <div className="flex items-center gap-1">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star
                                                                    key={i}
                                                                    className={cn(
                                                                        'w-3 h-3',
                                                                        i < review.rating
                                                                            ? 'fill-yellow-400 text-yellow-400'
                                                                            : 'text-gray-300'
                                                                    )}
                                                                />
                                                            ))}
                                                        </div>
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                                            {review.date}
                                                        </span>
                                                    </div>
                                                    <p className="text-gray-600 dark:text-gray-400 mb-3">
                                                        {review.comment}
                                                    </p>
                                                    <div className="flex items-center gap-4">
                                                        <button className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600">
                                                            <ThumbsUp className="w-4 h-4" />
                                                            Helpful ({review.helpful})
                                                        </button>
                                                        <button className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600">
                                                            <MessageCircle className="w-4 h-4" />
                                                            Reply
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Course Stats */}
                        <Card className="p-6">
                            <h4 className="font-semibold mb-4">Course Stats</h4>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Students Enrolled</span>
                                    <span className="font-medium">{courseData.total_students?.toLocaleString()}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Language</span>
                                    <span className="font-medium">English</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Last Updated</span>
                                    <span className="font-medium">Jan 2024</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Lectures</span>
                                    <span className="font-medium">{totalLessons}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Video Content</span>
                                    <span className="font-medium">{formatDuration(courseData.duration_minutes || 0)}</span>
                                </div>
                            </div>
                        </Card>

                        {/* Related Courses */}
                        <Card className="p-6">
                            <h4 className="font-semibold mb-4">Related Courses</h4>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex gap-3">
                                        <div className="w-16 h-12 bg-gray-200 dark:bg-gray-700 rounded flex-shrink-0" />
                                        <div className="min-w-0 flex-1">
                                            <h5 className="text-sm font-medium line-clamp-2 mb-1">
                                                Advanced React Patterns Course {i}
                                            </h5>
                                            <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                                <span>4.7</span>
                                            </div>
                                            <div className="text-sm font-medium text-primary-600">
                                                $79.99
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
