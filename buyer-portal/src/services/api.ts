// API service layer for buyer portal
const API_BASE_URL = 'http://localhost:9000'

interface ApiResponse<T> {
    data?: T
    error?: string
    status: number
}

class ApiService {
    private baseUrl: string
    private authToken: string | null = null

    constructor(baseUrl: string = API_BASE_URL) {
        this.baseUrl = baseUrl
        this.authToken = localStorage.getItem('buyer_auth_token')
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
        localStorage.setItem('buyer_auth_token', token)
    }

    clearAuthToken() {
        this.authToken = null
        localStorage.removeItem('buyer_auth_token')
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
    }) {
        return this.request('/store/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        })
    }

    async login(credentials: { email: string; password: string }) {
        return this.request('/store/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        })
    }

    async logout() {
        this.clearAuthToken()
        return { status: 200, data: { message: 'Logged out successfully' } }
    }

    // Course API calls
    async getCourses(params: { q?: string; category?: string; level?: string } = {}) {
        const queryParams = new URLSearchParams()
        Object.entries(params).forEach(([key, value]) => {
            if (value) queryParams.append(key, value)
        })

        const endpoint = `/store/courses${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
        return this.request(endpoint)
    }

    async getCourse(id: string) {
        return this.request(`/store/courses/${id}`)
    }

    // Enrollment API calls
    async getMyEnrollments() {
        return this.request('/store/me/enrollments')
    }

    async purchaseCourse(courseIds: string[]) {
        return this.request('/store/checkout/instant', {
            method: 'POST',
            body: JSON.stringify({
                course_ids: courseIds,
                customer_id: 'temp_customer_id' // Will be handled by auth middleware
            })
        })
    }

    // User profile
    async getProfile() {
        return this.request('/store/me/profile')
    }

    async updateProfile(profileData: any) {
        return this.request('/store/me/profile', {
            method: 'PUT',
            body: JSON.stringify(profileData)
        })
    }
}

export const apiService = new ApiService()
export default apiService
