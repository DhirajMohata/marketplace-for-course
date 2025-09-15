import { medusaIntegrationTestRunner } from "@medusajs/test-utils"
import { TestSetup, makeAuthHeaders } from "../helpers/test-setup"
import { jest } from "@jest/globals"

jest.setTimeout(30000)

medusaIntegrationTestRunner({
    testSuite: ({ getContainer, api }) => {
        let testSetup: TestSetup

        beforeEach(() => {
            testSetup = new TestSetup(getContainer())
        })

        afterEach(async () => {
            await testSetup.cleanup()
        })

        describe("Authentication Flow", () => {
            describe("Customer Authentication", () => {
                test("should register a new customer", async () => {
                    const customerData = {
                        email: "newcustomer@example.com",
                        password: "password123",
                        first_name: "New",
                        last_name: "Customer"
                    }

                    const response = await api.post("/store/auth/register", customerData)

                    expect(response.status).toBe(201)
                    expect(response.data.customer).toHaveProperty("id")
                    expect(response.data.customer.email).toBe(customerData.email)
                    expect(response.data.customer.first_name).toBe(customerData.first_name)
                })

                test("should login existing customer", async () => {
                    // Create a test customer first
                    const testCustomer = await testSetup.createTestCustomer({
                        email: "testcustomer@example.com",
                        first_name: "Test",
                        last_name: "Customer"
                    })

                    const loginData = {
                        email: testCustomer.email,
                        password: "password123"
                    }

                    const response = await api.post("/store/auth/login", loginData)

                    expect(response.status).toBe(200)
                    expect(response.data).toHaveProperty("token")
                    expect(response.data.user.id).toBe(testCustomer.id)
                    expect(response.data.user.type).toBe("customer")
                })

                test("should reject invalid customer login", async () => {
                    const invalidLogin = {
                        email: "nonexistent@example.com",
                        password: "wrongpassword"
                    }

                    const response = await api.post("/store/auth/login", invalidLogin)

                    expect(response.status).toBe(401)
                    expect(response.data.message).toBe("Invalid credentials")
                })
            })

            describe("Instructor Authentication", () => {
                test("should register a new instructor", async () => {
                    const instructorData = {
                        email: "newinstructor@example.com",
                        password: "password123",
                        first_name: "New",
                        last_name: "Instructor",
                        bio: "Experienced educator"
                    }

                    const response = await api.post("/seller/auth/register", instructorData)

                    expect(response.status).toBe(201)
                    expect(response.data.instructor).toHaveProperty("id")
                    expect(response.data.instructor.email).toBe(instructorData.email)
                    expect(response.data.instructor.status).toBe("active")
                })

                test("should login existing instructor", async () => {
                    const testInstructor = await testSetup.createTestInstructor({
                        email: "testinstructor@example.com",
                        first_name: "Test",
                        last_name: "Instructor"
                    })

                    const loginData = {
                        email: testInstructor.email,
                        password: "password123"
                    }

                    const response = await api.post("/seller/auth/login", loginData)

                    expect(response.status).toBe(200)
                    expect(response.data).toHaveProperty("token")
                    expect(response.data.user.id).toBe(testInstructor.id)
                    expect(response.data.user.type).toBe("instructor")
                })
            })

            describe("Protected Routes", () => {
                test("should require authentication for customer enrollments", async () => {
                    const response = await api.get("/store/me/enrollments")

                    expect(response.status).toBe(401)
                    expect(response.data.message).toBe("Authentication required")
                })

                test("should allow authenticated customer to access enrollments", async () => {
                    const testCustomer = await testSetup.createTestCustomer()

                    const response = await api.get(
                        "/store/me/enrollments",
                        { headers: makeAuthHeaders(testCustomer.token) }
                    )

                    expect(response.status).toBe(200)
                    expect(response.data).toHaveProperty("enrollments")
                    expect(Array.isArray(response.data.enrollments)).toBe(true)
                })

                test("should reject customer token for instructor routes", async () => {
                    const testCustomer = await testSetup.createTestCustomer()

                    const response = await api.get(
                        "/seller/courses",
                        { headers: makeAuthHeaders(testCustomer.token) }
                    )

                    expect(response.status).toBe(403)
                    expect(response.data.message).toBe("Instructor access required")
                })

                test("should reject instructor token for customer routes", async () => {
                    const testInstructor = await testSetup.createTestInstructor()

                    const response = await api.get(
                        "/store/me/enrollments",
                        { headers: makeAuthHeaders(testInstructor.token) }
                    )

                    expect(response.status).toBe(403)
                    expect(response.data.message).toBe("Customer access required")
                })
            })
        })
    }
})
