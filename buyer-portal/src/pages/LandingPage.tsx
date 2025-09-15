import React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CourseCard } from '@/components/course/CourseCard'
import { Course } from '@/types'
import {
    Search,
    Play,
    Users,
    Award,
    BookOpen,
    Star,
    ArrowRight,
    CheckCircle,
    TrendingUp,
    Globe,
    Zap
} from 'lucide-react'

// Demo data
const featuredCourses: Course[] = [
    {
        id: '1',
        title: 'Complete React Developer Course',
        subtitle: 'Master React.js with Redux, Hooks, Context API, and Next.js',
        description: 'Learn React from scratch with hands-on projects',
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
            bio: 'Full-stack developer with 8+ years experience',
            total_students: 89000,
            total_courses: 12,
            average_rating: 4.9
        }
    },
    {
        id: '2',
        title: 'Python for Data Science',
        subtitle: 'Complete Python bootcamp for data analysis and machine learning',
        description: 'Master Python, Pandas, NumPy, and Machine Learning',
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
            bio: 'Data Scientist at Google',
            total_students: 56000,
            total_courses: 8,
            average_rating: 4.8
        }
    },
    {
        id: '3',
        title: 'UI/UX Design Masterclass',
        subtitle: 'Design beautiful and functional user interfaces',
        description: 'Learn design principles, Figma, and user research',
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
            bio: 'Senior UX Designer at Apple',
            total_students: 78000,
            total_courses: 15,
            average_rating: 4.9
        }
    }
]

const categories = [
    { name: 'Development', icon: '💻', count: 1240, color: 'bg-blue-500' },
    { name: 'Business', icon: '📊', count: 890, color: 'bg-green-500' },
    { name: 'Design', icon: '🎨', count: 650, color: 'bg-purple-500' },
    { name: 'Marketing', icon: '📈', count: 420, color: 'bg-orange-500' },
    { name: 'Music', icon: '🎵', count: 340, color: 'bg-pink-500' },
    { name: 'Photography', icon: '📷', count: 280, color: 'bg-indigo-500' },
]

const stats = [
    { label: 'Students', value: '2M+', icon: Users },
    { label: 'Courses', value: '15K+', icon: BookOpen },
    { label: 'Instructors', value: '5K+', icon: Award },
    { label: 'Countries', value: '190+', icon: Globe },
]

export function LandingPage() {
    const handleCourseClick = (course: Course) => {
        window.location.href = `/course/${course.slug}`
    }

    const handleEnrollClick = (course: Course) => {
        console.log('Enroll clicked:', course.title)
        // Add to cart or enroll
    }

    const handleWishlistClick = (course: Course) => {
        console.log('Wishlist clicked:', course.title)
        // Add to wishlist
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white">
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative container mx-auto px-4 py-20 lg:py-32">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <Badge variant="outline" className="text-white border-white/30 bg-white/10">
                                    🚀 New courses added weekly
                                </Badge>
                                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                                    Learn Without
                                    <span className="block gradient-text bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                                        Limits
                                    </span>
                                </h1>
                                <p className="text-xl text-blue-100 leading-relaxed max-w-lg">
                                    Access thousands of courses from world-class instructors.
                                    Start learning today and advance your career.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a href="/browse">
                                    <Button size="lg" variant="secondary" className="gap-2 w-full sm:w-auto">
                                        <Search className="w-5 h-5" />
                                        Explore Courses
                                    </Button>
                                </a>
                                <Button size="lg" variant="outline" className="gap-2 text-white border-white hover:bg-white hover:text-primary-600">
                                    <Play className="w-5 h-5" />
                                    Watch Demo
                                </Button>
                            </div>

                            <div className="flex items-center gap-8 pt-4">
                                {stats.map((stat, index) => (
                                    <div key={index} className="text-center">
                                        <div className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-lg mb-2 mx-auto">
                                            <stat.icon className="w-6 h-6" />
                                        </div>
                                        <div className="font-bold text-2xl">{stat.value}</div>
                                        <div className="text-blue-200 text-sm">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative z-10">
                                <CourseCard
                                    course={featuredCourses[0]}
                                    variant="featured"
                                    onCardClick={handleCourseClick}
                                    onEnrollClick={handleEnrollClick}
                                    onWishlistClick={handleWishlistClick}
                                    className="transform rotate-3 hover:rotate-0 transition-transform duration-300"
                                />
                            </div>
                            <div className="absolute -top-4 -right-4 z-0">
                                <CourseCard
                                    course={featuredCourses[1]}
                                    variant="compact"
                                    onCardClick={handleCourseClick}
                                    className="opacity-60 transform -rotate-6"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 bg-white dark:bg-gray-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                            Explore Top Categories
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Discover courses in the most popular categories and start your learning journey
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {categories.map((category, index) => (
                            <Card
                                key={index}
                                hover
                                className="text-center p-6 cursor-pointer group"
                            >
                                <div className={cn(
                                    'w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl text-white group-hover:scale-110 transition-transform',
                                    category.color
                                )}>
                                    {category.icon}
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                    {category.name}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {category.count} courses
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Courses Section */}
            <section className="py-16 bg-gray-50 dark:bg-gray-800">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                                Featured Courses
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-400">
                                Hand-picked courses from our top instructors
                            </p>
                        </div>
                        <Button variant="outline" className="gap-2">
                            View All
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredCourses.map((course) => (
                            <CourseCard
                                key={course.id}
                                course={course}
                                onCardClick={handleCourseClick}
                                onEnrollClick={handleEnrollClick}
                                onWishlistClick={handleWishlistClick}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white dark:bg-gray-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                            Why Choose EduMarket?
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            We provide the best learning experience with industry-leading features
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card className="p-8 text-center">
                            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Zap className="w-8 h-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                                Fast Learning
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Learn at your own pace with bite-sized lessons and practical exercises
                            </p>
                        </Card>

                        <Card className="p-8 text-center">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                                Certified Courses
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Get certificates upon completion to boost your professional profile
                            </p>
                        </Card>

                        <Card className="p-8 text-center">
                            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <TrendingUp className="w-8 h-8 text-orange-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                                Career Growth
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Advance your career with in-demand skills taught by industry experts
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-primary-600 to-accent-600">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-3xl mx-auto text-white">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Ready to Start Learning?
                        </h2>
                        <p className="text-xl mb-8 text-blue-100">
                            Join millions of learners and start your journey today.
                            Get access to thousands of courses with our flexible plans.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" variant="secondary" className="gap-2">
                                <BookOpen className="w-5 h-5" />
                                Browse Courses
                            </Button>
                            <Button size="lg" variant="outline" className="gap-2 text-white border-white hover:bg-white hover:text-primary-600">
                                <Star className="w-5 h-5" />
                                Start Free Trial
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-12">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                                    <BookOpen className="w-5 h-5 text-white" />
                                </div>
                                <span className="font-bold text-xl text-white">EduMarket</span>
                            </div>
                            <p className="text-gray-400 mb-4">
                                The world's largest online learning marketplace with thousands of courses.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white mb-4">Categories</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition-colors">Development</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Business</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Design</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Marketing</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white mb-4">Support</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white mb-4">Company</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Investors</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-12 pt-8 text-center">
                        <p className="text-gray-400">
                            © 2024 EduMarket. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
