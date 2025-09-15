import React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { ThemeToggle } from '@/components/providers/ThemeProvider'
import {
    Search,
    ShoppingCart,
    Bell,
    Menu,
    GraduationCap,
    User,
    Settings,
    LogOut,
    Heart,
    BookOpen
} from 'lucide-react'

interface HeaderProps {
    isLoggedIn?: boolean
    user?: {
        id: string
        name: string
        email: string
        avatar?: string
    }
    cartItemsCount?: number
    onMenuClick?: () => void
    onSearchChange?: (query: string) => void
    onCartClick?: () => void
    onProfileClick?: () => void
    onLoginClick?: () => void
    onLogoutClick?: () => void
    className?: string
}

export function Header({
    isLoggedIn = false,
    user,
    cartItemsCount = 0,
    onMenuClick,
    onSearchChange,
    onCartClick,
    onProfileClick,
    onLoginClick,
    onLogoutClick,
    className
}: HeaderProps) {
    const [searchQuery, setSearchQuery] = React.useState('')
    const [showProfileMenu, setShowProfileMenu] = React.useState(false)
    const [showNotifications, setShowNotifications] = React.useState(false)

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setSearchQuery(value)
        onSearchChange?.(value)
    }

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
                            <span className="font-bold text-xl text-gray-900 dark:text-gray-100 hidden sm:block">
                                EduMarket
                            </span>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-6">
                            <a href="/browse" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                                Browse
                            </a>
                            <a href="/category/business" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                                Business
                            </a>
                            <a href="/category/technology" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                                Technology
                            </a>
                            <a href="/category/design" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                                Design
                            </a>
                        </nav>
                    </div>

                    {/* Center Section - Search */}
                    <div className="flex-1 max-w-2xl mx-4">
                        <Input
                            type="search"
                            placeholder="Search for courses, instructors, skills..."
                            value={searchQuery}
                            onChange={handleSearchChange}
                            icon={<Search className="h-4 w-4" />}
                            className="w-full"
                        />
                    </div>

                    {/* Right Section - Actions */}
                    <div className="flex items-center gap-3">
                        {/* Theme Toggle */}
                        <ThemeToggle />

                        {/* Instructor Link */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="hidden md:flex"
                        >
                            Teach on EduMarket
                        </Button>

                        {isLoggedIn ? (
                            <>
                                {/* Wishlist */}
                                <Button variant="ghost" size="sm" className="relative">
                                    <Heart className="h-5 w-5" />
                                </Button>

                                {/* Cart */}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="relative"
                                    onClick={onCartClick}
                                >
                                    <ShoppingCart className="h-5 w-5" />
                                    {cartItemsCount > 0 && (
                                        <Badge
                                            variant="error"
                                            size="sm"
                                            className="absolute -top-2 -right-2 min-w-[20px] h-5 text-xs"
                                        >
                                            {cartItemsCount > 99 ? '99+' : cartItemsCount}
                                        </Badge>
                                    )}
                                </Button>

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
                                                    <p className="text-sm font-medium">New course available!</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        React Advanced Patterns just launched
                                                    </p>
                                                </div>
                                                <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                                                    <p className="text-sm font-medium">Course completed</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        You finished JavaScript Fundamentals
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
                                            name={user?.name}
                                            src={user?.avatar}
                                            size="sm"
                                        />
                                    </button>

                                    {/* Profile Dropdown */}
                                    {showProfileMenu && (
                                        <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2">
                                            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                                    {user?.name}
                                                </p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {user?.email}
                                                </p>
                                            </div>

                                            <div className="py-2">
                                                <button
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                    onClick={onProfileClick}
                                                >
                                                    <User className="h-4 w-4" />
                                                    My Profile
                                                </button>

                                                <a
                                                    href="/dashboard"
                                                    className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                >
                                                    <BookOpen className="h-4 w-4" />
                                                    My Learning
                                                </a>

                                                <button className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                                    <Heart className="h-4 w-4" />
                                                    Wishlist
                                                </button>

                                                <button className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                                    <Settings className="h-4 w-4" />
                                                    Settings
                                                </button>

                                                <hr className="my-2 border-gray-200 dark:border-gray-700" />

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
                                    Sign up
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}
