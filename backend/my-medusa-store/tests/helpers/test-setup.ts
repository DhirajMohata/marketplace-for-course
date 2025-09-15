import { MedusaContainer } from "@medusajs/framework"
import { generateToken } from "../../src/middleware/auth"

export interface TestUser {
    id: string
    email: string
    type: 'customer' | 'instructor'
    token: string
    first_name?: string
    last_name?: string
}

export class TestSetup {
    private container: MedusaContainer

    constructor(container: MedusaContainer) {
        this.container = container
    }

    /**
     * Create a test customer
     */
    async createTestCustomer(data: {
        email?: string
        first_name?: string
        last_name?: string
    } = {}): Promise<TestUser> {
        const { Modules } = await import("@medusajs/framework/utils")
        const customerService = this.container.resolve(Modules.CUSTOMER)

        const customerData = {
            email: data.email || `test-customer-${Date.now()}@example.com`,
            first_name: data.first_name || "Test",
            last_name: data.last_name || "Customer",
        }

        const customer = await customerService.createCustomers(customerData)
        const token = generateToken({
            id: customer.id,
            email: customer.email,
            type: 'customer'
        })

        return {
            id: customer.id,
            email: customer.email,
            type: 'customer',
            token,
            first_name: customer.first_name,
            last_name: customer.last_name,
        }
    }

    /**
     * Create a test instructor
     */
    async createTestInstructor(data: {
        email?: string
        first_name?: string
        last_name?: string
    } = {}): Promise<TestUser> {
        const { Modules } = await import("@medusajs/framework/utils")
        const userService = this.container.resolve(Modules.USER)

        const userData = {
            email: data.email || `test-instructor-${Date.now()}@example.com`,
            first_name: data.first_name || "Test",
            last_name: data.last_name || "Instructor",
        }

        const user = await userService.createUsers(userData)
        const token = generateToken({
            id: user.id,
            email: user.email,
            type: 'instructor'
        })

        return {
            id: user.id,
            email: user.email,
            type: 'instructor',
            token,
            first_name: user.first_name,
            last_name: user.last_name,
        }
    }

    /**
     * Create a test course
     */
    async createTestCourse(instructorId: string, data: any = {}) {
        const coursesService = this.container.resolve("courses")

        const courseData = {
            title: data.title || `Test Course ${Date.now()}`,
            subtitle: data.subtitle || "A test course",
            slug: data.slug || `test-course-${Date.now()}`,
            description: data.description || "This is a test course",
            language: data.language || "English",
            level: data.level || "Beginner",
            status: data.status || "published",
            instructor_id: instructorId,
            ...data
        }

        return await coursesService.createCourse(courseData)
    }

    /**
     * Clean up test data
     */
    async cleanup() {
        // This would clean up test data in a real implementation
        // For now, we'll rely on test database cleanup
    }
}

/**
 * Helper to make authenticated requests in tests
 */
export const makeAuthHeaders = (token: string) => ({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
})

/**
 * Helper to make requests with publishable API key
 */
export const makeStoreHeaders = (publishableKey: string) => ({
    'x-publishable-api-key': publishableKey,
    'Content-Type': 'application/json',
})
