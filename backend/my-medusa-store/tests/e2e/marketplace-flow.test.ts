import request from "supertest"
import { Express } from "express"

// This would be the actual Medusa app instance in a real test
// For now, we'll mock the structure
let app: Express

describe("E2E Marketplace Flow", () => {
    const baseURL = "http://localhost:9000"
    let publishableKey: string
    let customerToken: string
    let instructorToken: string
    let courseId: string

    beforeAll(async () => {
        // In a real test, you'd start the Medusa server here
        publishableKey = "pk_ee55f92ae02c8d52cf1ccff5ef0d8d6692bf68c4b9ab723b56d3ba5b44edc89e"
    })

    afterAll(async () => {
        // Cleanup test data
    })

    describe("Complete User Journey", () => {
        test("1. Instructor registers and creates account", async () => {
            const response = await request(baseURL)
                .post("/seller/auth/register")
                .send({
                    email: "instructor-e2e@example.com",
                    password: "securepassword123",
                    first_name: "E2E",
                    last_name: "Instructor",
                    bio: "Expert in web development"
                })

            expect(response.status).toBe(201)
            expect(response.body.instructor).toHaveProperty("id")
            expect(response.body.message).toContain("successfully")
        })

        test("2. Instructor logs in", async () => {
            const response = await request(baseURL)
                .post("/seller/auth/login")
                .send({
                    email: "instructor-e2e@example.com",
                    password: "securepassword123"
                })

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("token")

            instructorToken = response.body.token
        })

        test("3. Instructor creates a new course", async () => {
            const courseData = {
                title: "E2E Test Course: React Mastery",
                subtitle: "Learn React from basics to advanced",
                slug: "e2e-react-mastery",
                description: "A comprehensive course covering React fundamentals, hooks, context, and advanced patterns. Perfect for developers looking to master React.",
                language: "English",
                level: "Intermediate",
                thumbnail_url: "https://example.com/react-course-thumb.jpg",
                promo_video_url: "https://example.com/react-promo.mp4",
                status: "published"
            }

            const response = await request(baseURL)
                .post("/seller/courses")
                .set("Authorization", `Bearer ${instructorToken}`)
                .send(courseData)

            expect(response.status).toBe(201)
            expect(response.body.course).toHaveProperty("id")
            expect(response.body.course.title).toBe(courseData.title)

            courseId = response.body.course.id
        })

        test("4. Instructor views their dashboard", async () => {
            const response = await request(baseURL)
                .get("/seller/dashboard?instructor_id=instructor_id")
                .set("Authorization", `Bearer ${instructorToken}`)

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("dashboard")
            expect(response.body.dashboard).toHaveProperty("totalCourses")
        })

        test("5. Customer registers", async () => {
            const response = await request(baseURL)
                .post("/store/auth/register")
                .send({
                    email: "customer-e2e@example.com",
                    password: "customerpass123",
                    first_name: "E2E",
                    last_name: "Customer"
                })

            expect(response.status).toBe(201)
            expect(response.body.customer).toHaveProperty("id")
        })

        test("6. Customer logs in", async () => {
            const response = await request(baseURL)
                .post("/store/auth/login")
                .send({
                    email: "customer-e2e@example.com",
                    password: "customerpass123"
                })

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("token")

            customerToken = response.body.token
        })

        test("7. Customer browses available courses", async () => {
            const response = await request(baseURL)
                .get("/store/courses")
                .set("x-publishable-api-key", publishableKey)

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("courses")
            expect(Array.isArray(response.body.courses)).toBe(true)
            expect(response.body.courses.length).toBeGreaterThan(0)
        })

        test("8. Customer searches for specific courses", async () => {
            const response = await request(baseURL)
                .get("/store/courses?q=React")
                .set("x-publishable-api-key", publishableKey)

            expect(response.status).toBe(200)
            expect(response.body.courses.length).toBeGreaterThan(0)

            // Should find our React course
            const reactCourse = response.body.courses.find((course: any) =>
                course.title.includes("React")
            )
            expect(reactCourse).toBeDefined()
        })

        test("9. Customer views course details", async () => {
            const response = await request(baseURL)
                .get(`/store/courses/${courseId}`)
                .set("x-publishable-api-key", publishableKey)

            expect(response.status).toBe(200)
            expect(response.body.course).toHaveProperty("id", courseId)
            expect(response.body.course).toHaveProperty("title")
            expect(response.body.course).toHaveProperty("description")
            expect(response.body.course).toHaveProperty("promo_video_url")
        })

        test("10. Customer purchases course (instant checkout)", async () => {
            // First, get customer ID from token or previous response
            const customerId = "customer_id_from_login" // In real test, extract from login response

            const response = await request(baseURL)
                .post("/store/checkout/instant")
                .set("x-publishable-api-key", publishableKey)
                .send({
                    customer_id: customerId,
                    course_ids: [courseId]
                })

            expect(response.status).toBe(201)
            expect(response.body).toHaveProperty("enrollments")
            expect(response.body.enrollments.length).toBe(1)
            expect(response.body.enrollments[0]).toHaveProperty("course_id", courseId)
        })

        test("11. Customer views their purchased courses", async () => {
            const response = await request(baseURL)
                .get("/store/me/enrollments")
                .set("Authorization", `Bearer ${customerToken}`)

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("enrollments")
            expect(response.body.enrollments.length).toBeGreaterThan(0)

            // Should include our purchased course
            const enrollment = response.body.enrollments.find((e: any) =>
                e.course_id === courseId
            )
            expect(enrollment).toBeDefined()
            expect(enrollment.status).toBe("active")
        })

        test("12. Instructor sees updated analytics after sale", async () => {
            const response = await request(baseURL)
                .get("/seller/dashboard?instructor_id=instructor_id")
                .set("Authorization", `Bearer ${instructorToken}`)

            expect(response.status).toBe(200)
            expect(response.body.dashboard).toHaveProperty("totalEnrollments")
            expect(response.body.dashboard.totalEnrollments).toBeGreaterThan(0)
        })
    })

    describe("Error Handling and Edge Cases", () => {
        test("should handle unauthorized access attempts", async () => {
            const response = await request(baseURL)
                .get("/seller/courses")
            // No authorization header

            expect(response.status).toBe(401)
            expect(response.body.message).toBe("Authentication required")
        })

        test("should handle invalid course ID", async () => {
            const response = await request(baseURL)
                .get("/store/courses/invalid_course_id")
                .set("x-publishable-api-key", publishableKey)

            expect(response.status).toBe(404)
        })

        test("should handle duplicate email registration", async () => {
            const response = await request(baseURL)
                .post("/store/auth/register")
                .send({
                    email: "customer-e2e@example.com", // Same email as before
                    password: "anotherpassword",
                    first_name: "Duplicate",
                    last_name: "User"
                })

            expect(response.status).toBe(400)
            expect(response.body.message).toContain("already exists")
        })

        test("should handle invalid login credentials", async () => {
            const response = await request(baseURL)
                .post("/store/auth/login")
                .send({
                    email: "nonexistent@example.com",
                    password: "wrongpassword"
                })

            expect(response.status).toBe(401)
            expect(response.body.message).toBe("Invalid credentials")
        })

        test("should handle missing publishable API key", async () => {
            const response = await request(baseURL)
                .get("/store/courses")
            // No publishable key header

            expect(response.status).toBe(400)
            expect(response.body.message).toContain("Publishable API key required")
        })
    })

    describe("Cross-Role Access Control", () => {
        test("customer should not access instructor routes", async () => {
            const response = await request(baseURL)
                .get("/seller/courses")
                .set("Authorization", `Bearer ${customerToken}`)

            expect(response.status).toBe(403)
            expect(response.body.message).toBe("Instructor access required")
        })

        test("instructor should not access customer-specific routes", async () => {
            const response = await request(baseURL)
                .get("/store/me/enrollments")
                .set("Authorization", `Bearer ${instructorToken}`)

            expect(response.status).toBe(403)
            expect(response.body.message).toBe("Customer access required")
        })

        test("instructor should only modify their own courses", async () => {
            // This would test that instructor A cannot modify instructor B's courses
            // Implementation depends on having multiple instructors in the test
        })
    })

    describe("Performance and Load", () => {
        test("should handle multiple concurrent course requests", async () => {
            const requests = Array(10).fill(null).map(() =>
                request(baseURL)
                    .get("/store/courses")
                    .set("x-publishable-api-key", publishableKey)
            )

            const responses = await Promise.all(requests)

            responses.forEach(response => {
                expect(response.status).toBe(200)
                expect(response.body).toHaveProperty("courses")
            })
        })
    })
})
