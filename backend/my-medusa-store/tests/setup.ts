// Test setup file
import { config } from "dotenv"
import { jest } from "@jest/globals"

// Load test environment variables
config({ path: ".env.test" })

// Set test environment
process.env.NODE_ENV = "test"

// Mock external services if needed
jest.mock("jsonwebtoken", () => ({
    sign: jest.fn((payload, secret, options) => {
        return `mock.jwt.token.${Buffer.from(JSON.stringify(payload)).toString('base64')}`
    }),
    verify: jest.fn((token, secret) => {
        if (token.startsWith('mock.jwt.token.')) {
            const payload = token.replace('mock.jwt.token.', '')
            return JSON.parse(Buffer.from(payload, 'base64').toString())
        }
        throw new Error('Invalid token')
    })
}))

// Global test timeout
jest.setTimeout(30000)

// Console suppression for cleaner test output
const originalConsoleError = console.error
beforeAll(() => {
    console.error = (...args) => {
        if (args[0]?.includes?.('Warning:') || args[0]?.includes?.('deprecated')) {
            return
        }
        originalConsoleError(...args)
    }
})

afterAll(() => {
    console.error = originalConsoleError
})
