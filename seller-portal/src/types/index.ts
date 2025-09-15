// Seller portal types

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
    total_revenue?: number
    created_at: string
    updated_at: string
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

export interface Instructor {
    id: string
    email: string
    first_name: string
    last_name: string
    bio?: string
    profile_image?: string
    website?: string
    linkedin?: string
    twitter?: string
    total_students?: number
    total_courses?: number
    total_revenue?: number
    average_rating?: number
    created_at: string
}

export interface Revenue {
    id: string
    instructor_id: string
    course_id: string
    amount: number
    currency: string
    date: string
    student_id: string
    order_id: string
}

export interface Analytics {
    overview: {
        total_students: number
        total_revenue: number
        total_courses: number
        average_rating: number
    }
    revenue: {
        this_month: number
        last_month: number
        this_year: number
        last_year: number
    }
    students: {
        new_this_month: number
        total_active: number
        completion_rate: number
    }
    courses: {
        published: number
        draft: number
        most_popular: Course[]
    }
    charts: {
        revenue_chart: { date: string; amount: number }[]
        students_chart: { date: string; count: number }[]
        ratings_distribution: { rating: number; count: number }[]
    }
}

export interface Student {
    id: string
    first_name: string
    last_name: string
    email: string
    avatar?: string
    enrolled_courses: number
    total_progress: number
    last_active: string
    created_at: string
}

export interface Review {
    id: string
    course_id: string
    student: {
        id: string
        name: string
        avatar?: string
    }
    rating: number
    comment: string
    created_at: string
    helpful_count: number
}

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

// Theme types
export type Theme = 'light' | 'dark' | 'system'

// Form types
export interface CourseFormData {
    title: string
    subtitle: string
    description: string
    level: 'Beginner' | 'Intermediate' | 'Advanced'
    language: string
    price: number
    category: string
    thumbnail?: File
    promo_video?: File
    sections: SectionFormData[]
}

export interface SectionFormData {
    title: string
    lessons: LessonFormData[]
}

export interface LessonFormData {
    title: string
    type: 'video' | 'article' | 'quiz'
    content?: string
    video_file?: File
    is_previewable: boolean
    duration_minutes?: number
}
