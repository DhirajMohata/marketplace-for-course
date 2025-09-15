import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { ThemeToggle } from '@/components/providers/ThemeProvider'
import {
    Bell,
    Menu,
    GraduationCap,
    User,
    Settings,
    LogOut,
    HelpCircle,
    BookOpen,
    DollarSign,
    BarChart3,
    Plus,
    Search
} from 'lucide-react'

interface SellerHeaderProps {
    isLoggedIn?: boolean
    instructor?: {
        id: string
        name: string
        email: string
        avatar?: string
        total_students?: number
        total_revenue?: number
    }
    onMenuClick?: () => void
    onProfileClick?: () => void
    onLoginClick?: () => void
    onLogoutClick?: () => void
    className?: string
}

export function SellerHeader({
    isLoggedIn = false,
    instructor,
    onMenuClick,
    onProfileClick,
    onLoginClick,
    onLogoutClick,
    className
}: SellerHeaderProps) {
    const [showProfileMenu, setShowProfileMenu] = React.useState(false)
    const [showNotifications, setShowNotifications] = React.useState(false)
    const navigate = useNavigate()
    const location = useLocation()

    return (
        <header className={cn(
            'sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm',
            className
        )}>
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between gap-4">
                    {/* Left Section - Logo & Navigation */}
                    <div className="flex items-center gap-6">
                        {/* Mobile menu button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onMenuClick}
                            className="lg:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>

                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                                <GraduationCap className="w-5 h-5 text-white" />
                            </div>
                            <div className="hidden sm:block">
                                <span className="font-bold text-xl text-gray-900 dark:text-gray-100">
                                    EduMarket
                                </span>
                                <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                                    Instructor
                                </span>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-6">
                            <Link
                                to="/dashboard"
                                className={cn(
                                    "text-sm font-medium transition-colors",
                                    location.pathname === '/dashboard'
                                        ? "text-gray-900 dark:text-gray-100"
                                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                )}
                            >
                                Dashboard
                            </Link>
                            <Link
                                to="/courses"
                                className={cn(
                                    "text-sm font-medium transition-colors",
                                    location.pathname === '/courses'
                                        ? "text-gray-900 dark:text-gray-100"
                                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                )}
                            >
                                My Courses
                            </Link>
                            <Link
                                to="/analytics"
                                className={cn(
                                    "text-sm font-medium transition-colors",
                                    location.pathname === '/analytics'
                                        ? "text-gray-900 dark:text-gray-100"
                                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                )}
                            >
                                Analytics
                            </Link>
                            <Link
                                to="/students"
                                className={cn(
                                    "text-sm font-medium transition-colors",
                                    location.pathname === '/students'
                                        ? "text-gray-900 dark:text-gray-100"
                                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                )}
                            >
                                Students
                            </Link>
                        </nav>
                    </div>

                    {/* Right Section - Actions */}
                    <div className="flex items-center gap-3">
                        {/* Quick Stats (when logged in) */}
                        {isLoggedIn && instructor && (
                            <div className="hidden md:flex items-center gap-4 mr-4">
                                <div className="flex items-center gap-1 text-sm">
                                    <BookOpen className="w-4 h-4 text-gray-500" />
                                    <span className="font-medium">{instructor.total_students?.toLocaleString() || 0}</span>
                                    <span className="text-gray-500">students</span>
                                </div>
                                <div className="flex items-center gap-1 text-sm">
                                    <DollarSign className="w-4 h-4 text-green-500" />
                                    <span className="font-medium text-green-600">
                                        ${instructor.total_revenue?.toLocaleString() || 0}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Create Course Button */}
                        {isLoggedIn && (
                            <Button
                                variant="primary"
                                size="sm"
                                className="gap-2"
                                onClick={() => navigate('/courses/new')}
                            >
                                <Plus className="w-4 h-4" />
                                <span className="hidden sm:inline">New Course</span>
                            </Button>
                        )}

                        {/* Theme Toggle */}
                        <ThemeToggle />

                        {/* Help */}
                        <Button variant="ghost" size="sm" className="hidden md:flex">
                            <HelpCircle className="h-5 w-5" />
                        </Button>

                        {isLoggedIn ? (
                            <>
                                {/* Notifications */}
                                <div className="relative">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setShowNotifications(!showNotifications)}
                                    >
                                        <Bell className="h-5 w-5" />
                                        <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                                    </Button>

                                    {/* Notifications Dropdown */}
                                    {showNotifications && (
                                        <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4">
                                            <div className="flex items-center justify-between mb-3">
                                                <h3 className="font-semibold">Notifications</h3>
                                                <Button variant="ghost" size="sm">
                                                    Mark all read
                                                </Button>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                                    <p className="text-sm font-medium">New student enrolled!</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        Sarah joined your React course
                                                    </p>
                                                </div>
                                                <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                                                    <p className="text-sm font-medium">Course review received</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        5-star review on Python course
                                                    </p>
                                                </div>
                                                <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                                                    <p className="text-sm font-medium">Payment processed</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        $89.99 revenue from course sales
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Profile */}
                                <div className="relative">
                                    <button
                                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                                        className="flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg p-1 transition-colors"
                                    >
                                        <Avatar
                                            name={instructor?.name}
                                            src={instructor?.avatar}
                                            size="sm"
                                        />
                                        <div className="hidden sm:block text-left">
                                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                {instructor?.name}
                                            </div>
                                            <div className="text-xs text-gray-600 dark:text-gray-400">
                                                Instructor
                                            </div>
                                        </div>
                                    </button>

                                    {/* Profile Dropdown */}
                                    {showProfileMenu && (
                                        <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2">
                                            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                                    {instructor?.name}
                                                </p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {instructor?.email}
                                                </p>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <div className="text-xs">
                                                        <span className="font-medium">{instructor?.total_students || 0}</span>
                                                        <span className="text-gray-500 ml-1">students</span>
                                                    </div>
                                                    <div className="text-xs">
                                                        <span className="font-medium text-green-600">
                                                            ${instructor?.total_revenue || 0}
                                                        </span>
                                                        <span className="text-gray-500 ml-1">earned</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="py-2">
                                                <button
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                    onClick={onProfileClick}
                                                >
                                                    <User className="h-4 w-4" />
                                                    Instructor Profile
                                                </button>

                                                <Link
                                                    to="/dashboard"
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                    onClick={() => setShowProfileMenu(false)}
                                                >
                                                    <BarChart3 className="h-4 w-4" />
                                                    Dashboard
                                                </Link>

                                                <Link
                                                    to="/analytics"
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                    onClick={() => setShowProfileMenu(false)}
                                                >
                                                    <BarChart3 className="h-4 w-4" />
                                                    Analytics
                                                </Link>

                                                <button className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                                    <Settings className="h-4 w-4" />
                                                    Settings
                                                </button>

                                                <hr className="my-2 border-gray-200 dark:border-gray-700" />

                                                <a
                                                    href="http://localhost:3000"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                >
                                                    <Search className="h-4 w-4" />
                                                    Student View
                                                </a>

                                                <button
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                                    onClick={onLogoutClick}
                                                >
                                                    <LogOut className="h-4 w-4" />
                                                    Sign out
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Login/Register buttons */}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={onLoginClick}
                                >
                                    Log in
                                </Button>
                                <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={onLoginClick}
                                >
                                    Get Started
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}
