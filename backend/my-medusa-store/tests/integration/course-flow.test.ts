import { medusaIntegrationTestRunner } from "@medusajs/test-utils"
import { TestSetup, makeAuthHeaders, makeStoreHeaders } from "../helpers/test-setup"
import { jest } from "@jest/globals"

jest.setTimeout(30000)

medusaIntegrationTestRunner({
    testSuite: ({ getContainer, api }) => {
        let testSetup: TestSetup
        const publishableKey = "pk_ee55f92ae02c8d52cf1ccff5ef0d8d6692bf68c4b9ab723b56d3ba5b44edc89e"

        beforeEach(() => {
            testSetup = new TestSetup(getContainer())
        })

        afterEach(async () => {
            await testSetup.cleanup()
        })

        describe("Complete Course Flow", () => {
            describe("Instructor Course Management", () => {
                test("should allow instructor to create a course", async () => {
                    const instructor = await testSetup.createTestInstructor()

                    const courseData = {
                        title: "Complete JavaScript Course",
                        subtitle: "From Beginner to Advanced",
                        slug: "complete-javascript-course",
                        description: "Learn JavaScript from scratch",
                        language: "English",
                        level: "Beginner",
                        status: "published"
                    }

                    const response = await api.post(
                        "/seller/courses",
                        courseData,
                        { headers: makeAuthHeaders(instructor.token) }
                    )

                    expect(response.status).toBe(201)
                    expect(response.data.course).toHaveProperty("id")
                    expect(response.data.course.title).toBe(courseData.title)
                    expect(response.data.course.instructor_id).toBe(instructor.id)
                })

                test("should allow instructor to list their courses", async () => {
                    const instructor = await testSetup.createTestInstructor()

                    // Create a test course
                    await testSetup.createTestCourse(instructor.id, {
                        title: "Test Course 1"
                    })

                    const response = await api.get(
                        `/seller/courses?instructor_id=${instructor.id}`,
                        { headers: makeAuthHeaders(instructor.token) }
                    )

                    expect(response.status).toBe(200)
                    expect(response.data).toHaveProperty("courses")
                    expect(response.data.courses.length).toBeGreaterThan(0)
                })

                test("should allow instructor to update their course", async () => {
                    const instructor = await testSetup.createTestInstructor()
                    const course = await testSetup.createTestCourse(instructor.id)

                    const updateData = {
                        title: "Updated Course Title",
                        description: "Updated description"
                    }

                    const response = await api.put(
                        `/seller/courses/${course.id}`,
                        updateData,
                        { headers: makeAuthHeaders(instructor.token) }
                    )

                    expect(response.status).toBe(200)
                    expect(response.data.course.title).toBe(updateData.title)
                })

                test("should allow instructor to delete their course", async () => {
                    const instructor = await testSetup.createTestInstructor()
                    const course = await testSetup.createTestCourse(instructor.id)

                    const response = await api.delete(
                        `/seller/courses/${course.id}`,
                        { headers: makeAuthHeaders(instructor.token) }
                    )

                    expect(response.status).toBe(200)
                })

                test("should prevent instructor from modifying other instructor's courses", async () => {
                    const instructor1 = await testSetup.createTestInstructor()
                    const instructor2 = await testSetup.createTestInstructor()

                    const course = await testSetup.createTestCourse(instructor1.id)

                    const response = await api.put(
                        `/seller/courses/${course.id}`,
                        { title: "Hacked Course" },
                        { headers: makeAuthHeaders(instructor2.token) }
                    )

                    expect(response.status).toBe(403)
                })
            })

            describe("Customer Course Discovery and Purchase", () => {
                test("should allow anyone to browse courses", async () => {
                    const instructor = await testSetup.createTestInstructor()
                    await testSetup.createTestCourse(instructor.id, {
                        title: "Public Course",
                        status: "published"
                    })

                    const response = await api.get(
                        "/store/courses",
                        { headers: makeStoreHeaders(publishableKey) }
                    )

                    expect(response.status).toBe(200)
                    expect(response.data).toHaveProperty("courses")
                })

                test("should allow course search and filtering", async () => {
                    const instructor = await testSetup.createTestInstructor()
                    await testSetup.createTestCourse(instructor.id, {
                        title: "JavaScript Fundamentals",
                        status: "published"
                    })

                    const response = await api.get(
                        "/store/courses?q=JavaScript",
                        { headers: makeStoreHeaders(publishableKey) }
                    )

                    expect(response.status).toBe(200)
                    expect(response.data.courses.length).toBeGreaterThan(0)
                })

                test("should allow viewing course details", async () => {
                    const instructor = await testSetup.createTestInstructor()
                    const course = await testSetup.createTestCourse(instructor.id, {
                        status: "published"
                    })

                    const response = await api.get(
                        `/store/courses/${course.id}`,
                        { headers: makeStoreHeaders(publishableKey) }
                    )

                    expect(response.status).toBe(200)
                    expect(response.data.course.id).toBe(course.id)
                })

                test("should allow instant course purchase", async () => {
                    const customer = await testSetup.createTestCustomer()
                    const instructor = await testSetup.createTestInstructor()
                    const course = await testSetup.createTestCourse(instructor.id, {
                        status: "published"
                    })

                    const purchaseData = {
                        customer_id: customer.id,
                        course_ids: [course.id]
                    }

                    const response = await api.post(
                        "/store/checkout/instant",
                        purchaseData,
                        { headers: makeStoreHeaders(publishableKey) }
                    )

                    expect(response.status).toBe(201)
                    expect(response.data).toHaveProperty("enrollments")
                    expect(response.data.enrollments.length).toBe(1)
                    expect(response.data.enrollments[0].course_id).toBe(course.id)
                    expect(response.data.enrollments[0].customer_id).toBe(customer.id)
                })

                test("should show purchased courses in customer enrollments", async () => {
                    const customer = await testSetup.createTestCustomer()
                    const instructor = await testSetup.createTestInstructor()
                    const course = await testSetup.createTestCourse(instructor.id)

                    // Purchase the course
                    await api.post(
                        "/store/checkout/instant",
                        {
                            customer_id: customer.id,
                            course_ids: [course.id]
                        },
                        { headers: makeStoreHeaders(publishableKey) }
                    )

                    // Check enrollments
                    const response = await api.get(
                        "/store/me/enrollments",
                        { headers: makeAuthHeaders(customer.token) }
                    )

                    expect(response.status).toBe(200)
                    expect(response.data.enrollments.length).toBeGreaterThan(0)
                    expect(response.data.enrollments[0].course_id).toBe(course.id)
                })
            })

            describe("End-to-End User Journey", () => {
                test("complete instructor journey: register → login → create course → view analytics", async () => {
                    // 1. Register as instructor
                    const registerResponse = await api.post("/seller/auth/register", {
                        email: "instructor@example.com",
                        password: "password123",
                        first_name: "John",
                        last_name: "Doe",
                        bio: "Experienced educator"
                    })
                    expect(registerResponse.status).toBe(201)

                    // 2. Login
                    const loginResponse = await api.post("/seller/auth/login", {
                        email: "instructor@example.com",
                        password: "password123"
                    })
                    expect(loginResponse.status).toBe(200)
                    const { token } = loginResponse.data

                    // 3. Create a course
                    const courseResponse = await api.post(
                        "/seller/courses",
                        {
                            title: "Full-Stack Web Development",
                            subtitle: "Build modern web applications",
                            slug: "fullstack-web-dev",
                            description: "Complete course on web development",
                            language: "English",
                            level: "Intermediate",
                            status: "published"
                        },
                        { headers: makeAuthHeaders(token) }
                    )
                    expect(courseResponse.status).toBe(201)

                    // 4. View instructor dashboard
                    const dashboardResponse = await api.get(
                        `/seller/dashboard?instructor_id=${loginResponse.data.user.id}`,
                        { headers: makeAuthHeaders(token) }
                    )
                    expect(dashboardResponse.status).toBe(200)
                    expect(dashboardResponse.data).toHaveProperty("dashboard")
                })

                test("complete customer journey: register → login → browse → purchase → access", async () => {
                    // Setup: Create an instructor and course first
                    const instructor = await testSetup.createTestInstructor()
                    const course = await testSetup.createTestCourse(instructor.id, {
                        title: "Customer Test Course",
                        status: "published"
                    })

                    // 1. Register as customer
                    const registerResponse = await api.post("/store/auth/register", {
                        email: "customer@example.com",
                        password: "password123",
                        first_name: "Jane",
                        last_name: "Smith"
                    })
                    expect(registerResponse.status).toBe(201)

                    // 2. Login
                    const loginResponse = await api.post("/store/auth/login", {
                        email: "customer@example.com",
                        password: "password123"
                    })
                    expect(loginResponse.status).toBe(200)
                    const { token } = loginResponse.data

                    // 3. Browse courses
                    const browseResponse = await api.get(
                        "/store/courses",
                        { headers: makeStoreHeaders(publishableKey) }
                    )
                    expect(browseResponse.status).toBe(200)

                    // 4. View course details
                    const detailResponse = await api.get(
                        `/store/courses/${course.id}`,
                        { headers: makeStoreHeaders(publishableKey) }
                    )
                    expect(detailResponse.status).toBe(200)

                    // 5. Purchase course
                    const purchaseResponse = await api.post(
                        "/store/checkout/instant",
                        {
                            customer_id: loginResponse.data.user.id,
                            course_ids: [course.id]
                        },
                        { headers: makeStoreHeaders(publishableKey) }
                    )
                    expect(purchaseResponse.status).toBe(201)

                    // 6. Access purchased courses
                    const enrollmentsResponse = await api.get(
                        "/store/me/enrollments",
                        { headers: makeAuthHeaders(token) }
                    )
                    expect(enrollmentsResponse.status).toBe(200)
                    expect(enrollmentsResponse.data.enrollments.length).toBeGreaterThan(0)
                })
            })
        })
    }
})
