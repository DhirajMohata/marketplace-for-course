import { Request, Response } from "express"
import {
    authenticateCustomer,
    authenticateInstructor,
    generateToken,
    verifyToken
} from "../../src/middleware/auth"

// Mock Medusa modules
const mockCustomerService = {
    retrieveCustomer: jest.fn(),
}

const mockUserService = {
    retrieveUser: jest.fn(),
}

const mockScope = {
    resolve: jest.fn((module: string) => {
        if (module === "customer") return mockCustomerService
        if (module === "user") return mockUserService
        return null
    })
}

describe("Authentication Middleware", () => {
    let mockReq: any
    let mockRes: any
    let mockNext: jest.Mock

    beforeEach(() => {
        mockReq = {
            headers: {},
            cookies: {},
            scope: mockScope,
        }
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        }
        mockNext = jest.fn()

        // Reset mocks
        jest.clearAllMocks()
    })

    describe("Token Generation and Verification", () => {
        test("should generate valid JWT token", () => {
            const user = {
                id: "user_123",
                email: "test@example.com",
                type: "customer" as const
            }

            const token = generateToken(user)
            expect(typeof token).toBe("string")
            expect(token.length).toBeGreaterThan(0)

            const decoded = verifyToken(token)
            expect(decoded.id).toBe(user.id)
            expect(decoded.email).toBe(user.email)
            expect(decoded.type).toBe(user.type)
        })

        test("should reject invalid token", () => {
            expect(() => {
                verifyToken("invalid.token.here")
            }).toThrow()
        })
    })

    describe("Customer Authentication", () => {
        test("should authenticate valid customer token", async () => {
            const token = generateToken({
                id: "cust_123",
                email: "customer@example.com",
                type: "customer"
            })

            mockReq.headers.authorization = `Bearer ${token}`

            await authenticateCustomer(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalledWith() // Called without error
            expect(mockReq.user).toEqual({
                id: "cust_123",
                email: "customer@example.com",
                type: "customer",
                first_name: undefined,
                last_name: undefined,
            })
        })

        test("should reject request without token", async () => {
            await authenticateCustomer(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
                message: "Authentication required"
            }))
        })

        test("should reject instructor token for customer auth", async () => {
            const token = generateToken({
                id: "user_123",
                email: "instructor@example.com",
                type: "instructor"
            })

            mockReq.headers.authorization = `Bearer ${token}`

            await authenticateCustomer(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
                message: "Customer access required"
            }))
        })

        test("should reject invalid token", async () => {
            mockReq.headers.authorization = `Bearer invalid.token.here`

            await authenticateCustomer(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
                message: "Invalid token"
            }))
        })
    })

    describe("Instructor Authentication", () => {
        test("should authenticate valid instructor token", async () => {
            const token = generateToken({
                id: "user_123",
                email: "instructor@example.com",
                type: "instructor"
            })

            mockReq.headers.authorization = `Bearer ${token}`

            await authenticateInstructor(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalledWith() // Called without error
            expect(mockReq.user).toEqual({
                id: "user_123",
                email: "instructor@example.com",
                type: "instructor",
                first_name: undefined,
                last_name: undefined,
            })
        })

        test("should reject customer token for instructor auth", async () => {
            const token = generateToken({
                id: "cust_123",
                email: "customer@example.com",
                type: "customer"
            })

            mockReq.headers.authorization = `Bearer ${token}`

            await authenticateInstructor(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalledWith(expect.objectContaining({
                message: "Instructor access required"
            }))
        })
    })

    describe("Token Extraction", () => {
        test("should extract token from Authorization header", async () => {
            const token = generateToken({
                id: "test_123",
                email: "test@example.com",
                type: "customer"
            })

            mockReq.headers.authorization = `Bearer ${token}`
            mockCustomerService.retrieveCustomer.mockResolvedValue({
                id: "test_123",
                email: "test@example.com"
            })

            await authenticateCustomer(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalled()
        })

        test("should extract token from cookies", async () => {
            const token = generateToken({
                id: "test_123",
                email: "test@example.com",
                type: "customer"
            })

            mockReq.cookies = { 'auth-token': token }
            mockCustomerService.retrieveCustomer.mockResolvedValue({
                id: "test_123",
                email: "test@example.com"
            })

            await authenticateCustomer(mockReq, mockRes, mockNext)

            expect(mockNext).toHaveBeenCalled()
        })
    })
})
