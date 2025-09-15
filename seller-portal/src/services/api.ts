// API service layer for seller portal
const API_BASE_URL = 'http://localhost:9000'

interface ApiResponse<T> {
    data?: T
    error?: string
    status: number
}

class SellerApiService {
    private baseUrl: string
    private authToken: string | null = null

    constructor(baseUrl: string = API_BASE_URL) {
        this.baseUrl = baseUrl
        this.authToken = localStorage.getItem('seller_auth_token')
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<ApiResponse<T>> {
        const url = `${this.baseUrl}${endpoint}`

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'x-publishable-api-key': 'pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a',
            ...options.headers as Record<string, string>
        }

        if (this.authToken) {
            headers.Authorization = `Bearer ${this.authToken}`
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers,
                mode: 'cors',
            })

            const data = await response.json()

            if (!response.ok) {
                return {
                    error: data.message || 'An error occurred',
                    status: response.status
                }
            }

            return {
                data,
                status: response.status
            }
        } catch (error) {
            return {
                error: error instanceof Error ? error.message : 'Network error',
                status: 0
            }
        }
    }

    // Authentication methods
    setAuthToken(token: string) {
        this.authToken = token
        localStorage.setItem('seller_auth_token', token)
    }

    clearAuthToken() {
        this.authToken = null
        localStorage.removeItem('seller_auth_token')
    }

    getAuthToken(): string | null {
        return this.authToken
    }

    isAuthenticated(): boolean {
        return !!this.authToken
    }

    // Auth API calls
    async register(userData: {
        email: string
        password: string
        first_name: string
        last_name: string
        bio?: string
    }) {
        return this.request('/seller/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        })
    }

    async login(credentials: { email: string; password: string }) {
        return this.request('/seller/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        })
    }

    async logout() {
        this.clearAuthToken()
        return { status: 200, data: { message: 'Logged out successfully' } }
    }

    // Course management API calls
    async getCourses() {
        return this.request('/seller/courses')
    }

    async getCourse(id: string) {
        return this.request(`/seller/courses/${id}`)
    }

    async createCourse(courseData: {
        title: string
        subtitle?: string
        description?: string
        slug: string
        language?: string
        level?: string
        price?: number
        category?: string
        thumbnail_url?: string
        promo_video_url?: string
    }) {
        return this.request('/seller/courses', {
            method: 'POST',
            body: JSON.stringify(courseData)
        })
    }

    async updateCourse(id: string, courseData: any) {
        return this.request(`/seller/courses/${id}`, {
            method: 'PUT',
            body: JSON.stringify(courseData)
        })
    }

    async deleteCourse(id: string) {
        return this.request(`/seller/courses/${id}`, {
            method: 'DELETE'
        })
    }

    // Section management
    async createSection(sectionData: {
        course_id: string
        title: string
        description?: string
        order_index: number
    }) {
        return this.request('/seller/sections', {
            method: 'POST',
            body: JSON.stringify(sectionData)
        })
    }

    async getSectionsByCourse(courseId: string) {
        return this.request(`/seller/courses/${courseId}/sections`)
    }

    async updateSection(id: string, sectionData: any) {
        return this.request(`/seller/sections/${id}`, {
            method: 'PUT',
            body: JSON.stringify(sectionData)
        })
    }

    async deleteSection(id: string) {
        return this.request(`/seller/sections/${id}`, {
            method: 'DELETE'
        })
    }

    // Lesson management
    async createLesson(lessonData: {
        section_id: string
        title: string
        type: string
        description?: string
        video_url?: string
        content_url?: string
        is_previewable: boolean
        duration_minutes?: number
        order_index: number
    }) {
        return this.request('/seller/lessons', {
            method: 'POST',
            body: JSON.stringify(lessonData)
        })
    }

    async getLessonsBySection(sectionId: string) {
        return this.request(`/seller/sections/${sectionId}/lessons`)
    }

    async updateLesson(id: string, lessonData: any) {
        return this.request(`/seller/lessons/${id}`, {
            method: 'PUT',
            body: JSON.stringify(lessonData)
        })
    }

    async deleteLesson(id: string) {
        return this.request(`/seller/lessons/${id}`, {
            method: 'DELETE'
        })
    }

    // Dashboard and analytics
    async getDashboardStats() {
        return this.request('/seller/dashboard/stats')
    }

    async getRevenueStats(period: 'week' | 'month' | 'year' = 'month') {
        return this.request(`/seller/dashboard/revenue?period=${period}`)
    }

    // File upload (for course thumbnails and videos) with progress tracking
    async uploadFile(file: File, onProgress?: (progress: number) => void): Promise<ApiResponse<{ url: string }>> {
        return new Promise<ApiResponse<{ url: string }>>((resolve) => {
            const formData = new FormData()
            formData.append('file', file)

            const xhr = new XMLHttpRequest()

            if (onProgress) {
                xhr.upload.addEventListener('progress', (event) => {
                    if (event.lengthComputable) {
                        const progress = (event.loaded / event.total) * 100
                        onProgress(progress)
                    }
                })
            }

            xhr.addEventListener('load', () => {
                try {
                    const response = JSON.parse(xhr.responseText)

                    if (xhr.status === 200) {
                        resolve({ data: response, status: xhr.status })
                    } else {
                        resolve({
                            error: response.error || response.message || `Upload failed with status ${xhr.status}`,
                            status: xhr.status
                        })
                    }
                } catch (error) {
                    resolve({
                        error: xhr.status === 200 ? 'Invalid response format' : `Upload failed with status ${xhr.status}`,
                        status: xhr.status
                    })
                }
            })

            xhr.addEventListener('error', () => {
                resolve({ error: 'Network error during upload', status: 0 })
            })

            xhr.addEventListener('timeout', () => {
                resolve({ error: 'Upload timeout', status: 0 })
            })

            xhr.open('POST', `${this.baseUrl}/seller/upload`)

            // Set headers
            if (this.authToken) {
                xhr.setRequestHeader('Authorization', `Bearer ${this.authToken}`)
            }
            xhr.setRequestHeader('x-publishable-api-key', 'pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a')

            // Set timeout (5 minutes for large files)
            xhr.timeout = 5 * 60 * 1000

            xhr.send(formData)
        })
    }



    // User profile
    async getProfile() {
        return this.request('/seller/me/profile')
    }

    async updateProfile(profileData: any) {
        return this.request('/seller/me/profile', {
            method: 'PUT',
            body: JSON.stringify(profileData)
        })
    }
}

export const sellerApiService = new SellerApiService()
export default sellerApiService
