// Core types for the course marketplace

export interface Course {
    id: string
    title: string
    subtitle?: string
    description?: string
    slug: string
    language: string
    level: 'Beginner' | 'Intermediate' | 'Advanced'
    duration_minutes?: number
    thumbnail_url?: string
    promo_video_url?: string
    status: 'draft' | 'published' | 'archived'
    instructor_id: string
    price?: number
    rating?: number
    total_ratings?: number
    total_students?: number
    created_at: string
    updated_at: string
    instructor?: Instructor
    sections?: CourseSection[]
}

export interface CourseSection {
    id: string
    course_id: string
    title: string
    order_index: number
    lessons?: CourseLesson[]
}

export interface CourseLesson {
    id: string
    section_id: string
    title: string
    type: 'video' | 'article' | 'quiz'
    video_url?: string
    content_url?: string
    is_previewable: boolean
    duration_minutes?: number
    order_index: number
}

export interface Enrollment {
    id: string
    course_id: string
    customer_id: string
    order_id?: string
    status: 'active' | 'completed' | 'cancelled'
    access_started_at: string
    progress?: number
    course?: Course
}

export interface Instructor {
    id: string
    email: string
    first_name: string
    last_name: string
    bio?: string
    profile_image?: string
    total_students?: number
    total_courses?: number
    average_rating?: number
}

export interface User {
    id: string
    email: string
    first_name: string
    last_name: string
    type: 'customer' | 'instructor'
    profile_image?: string
    created_at: string
}

export interface CartItem {
    course: Course
    quantity: number
}

export interface FilterOptions {
    categories?: string[]
    levels?: string[]
    languages?: string[]
    priceRange?: {
        min: number
        max: number
    }
    duration?: {
        min: number
        max: number
    }
    rating?: number
}

export interface SearchFilters {
    query?: string
    category?: string
    level?: string
    language?: string
    sort?: 'relevance' | 'popularity' | 'rating' | 'newest' | 'price_low' | 'price_high'
    page?: number
    limit?: number
}

export interface PaginationMeta {
    current_page: number
    total_pages: number
    total_items: number
    items_per_page: number
    has_next: boolean
    has_previous: boolean
}

export interface ApiResponse<T> {
    data: T
    meta?: PaginationMeta
    message?: string
    status: 'success' | 'error'
}

export interface CourseProgress {
    course_id: string
    completed_lessons: string[]
    current_lesson_id?: string
    progress_percentage: number
    last_accessed: string
}

// Theme types
export type Theme = 'light' | 'dark' | 'system'

// UI Component types
export interface ButtonProps {
    variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
    size?: 'sm' | 'md' | 'lg' | 'xl'
    disabled?: boolean
    loading?: boolean
    fullWidth?: boolean
}

export interface InputProps {
    variant?: 'default' | 'error' | 'success'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    required?: boolean
    error?: string
    helperText?: string
}

export interface CardProps {
    variant?: 'default' | 'elevated' | 'outlined' | 'glass'
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
    hover?: boolean
}
