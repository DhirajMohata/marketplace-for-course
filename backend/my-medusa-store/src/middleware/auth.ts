import { MedusaRequest, MedusaResponse, NextFunction } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import jwt from "jsonwebtoken"

export interface AuthenticatedRequest extends MedusaRequest {
    user?: {
        id: string
        email: string
        type: 'customer' | 'instructor'
        first_name?: string
        last_name?: string
    }
}

// JWT secret (should be in environment variables)
const JWT_SECRET = process.env.JWT_SECRET || "supersecret"

/**
 * Middleware to authenticate customers (buyers)
 */
export const authenticateCustomer = async (
    req: AuthenticatedRequest,
    res: MedusaResponse,
    next: NextFunction
) => {
    try {
        const token = extractToken(req)
        if (!token) {
            const error = new Error("Authentication required")
                ; (error as any).statusCode = 401
            return next(error)
        }

        const decoded = jwt.verify(token, JWT_SECRET) as any
        if (decoded.type !== 'customer') {
            const error = new Error("Customer access required")
                ; (error as any).statusCode = 403
            return next(error)
        }

        // For now, skip actual customer verification since we don't have real customers
        // In production, you'd verify the customer exists
        req.user = {
            id: decoded.id,
            email: decoded.email,
            type: 'customer',
            first_name: decoded.first_name,
            last_name: decoded.last_name,
        }

        next()
    } catch (error) {
        console.error("Customer authentication error:", error)
        const authError = new Error("Invalid token")
            ; (authError as any).statusCode = 401
        return next(authError)
    }
}

/**
 * Middleware to authenticate instructors (sellers)
 */
export const authenticateInstructor = async (
    req: AuthenticatedRequest,
    res: MedusaResponse,
    next: NextFunction
) => {
    try {
        const token = extractToken(req)
        if (!token) {
            const error = new Error("Authentication required")
                ; (error as any).statusCode = 401
            return next(error)
        }

        const decoded = jwt.verify(token, JWT_SECRET) as any
        if (decoded.type !== 'instructor') {
            const error = new Error("Instructor access required")
                ; (error as any).statusCode = 403
            return next(error)
        }

        // For now, skip actual user verification since we don't have real users  
        // In production, you'd verify the instructor exists
        console.log("Auth successful for decoded:", decoded)
        req.user = {
            id: decoded.id,
            email: decoded.email,
            type: 'instructor',
            user_type: 'instructor',
            first_name: decoded.first_name,
            last_name: decoded.last_name,
        }

        next()
    } catch (error) {
        console.error("Instructor authentication error:", error)
        const authError = new Error("Invalid token")
            ; (authError as any).statusCode = 401
        return next(authError)
    }
}

/**
 * Optional authentication - sets user if token is valid, but doesn't require it
 */
export const optionalAuth = async (
    req: AuthenticatedRequest,
    res: MedusaResponse,
    next: NextFunction
) => {
    try {
        const token = extractToken(req)
        if (!token) {
            return next()
        }

        const decoded = jwt.verify(token, JWT_SECRET) as any

        if (decoded.type === 'customer') {
            const customerModuleService = req.scope.resolve(Modules.CUSTOMER)
            const customer = await customerModuleService.retrieveCustomer(decoded.id)
            if (customer) {
                req.user = {
                    id: customer.id,
                    email: customer.email,
                    type: 'customer',
                    first_name: customer.first_name,
                    last_name: customer.last_name,
                }
            }
        } else if (decoded.type === 'instructor') {
            const userModuleService = req.scope.resolve(Modules.USER)
            const user = await userModuleService.retrieveUser(decoded.id)
            if (user) {
                req.user = {
                    id: user.id,
                    email: user.email,
                    type: 'instructor',
                    first_name: user.first_name,
                    last_name: user.last_name,
                }
            }
        }

        next()
    } catch (error) {
        // Invalid token, but optional auth so continue without user
        next()
    }
}

/**
 * Middleware to check if user owns a resource (for instructors)
 */
export const requireOwnership = (resourceIdParam: string = 'id') => {
    return async (req: AuthenticatedRequest, res: MedusaResponse, next: NextFunction) => {
        if (!req.user || req.user.type !== 'instructor') {
            return res.status(403).json({ message: "Instructor access required" })
        }

        // For course ownership, we'll check in the route handler
        // This middleware just ensures we have an authenticated instructor
        next()
    }
}

/**
 * Extract JWT token from Authorization header or cookies
 */
function extractToken(req: MedusaRequest): string | null {
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.startsWith('Bearer ')) {
        return authHeader.substring(7)
    }

    // Also check cookies for frontend sessions
    const token = req.cookies?.['auth-token']
    if (token) {
        return token
    }

    return null
}

/**
 * Generate JWT token for user
 */
export const generateToken = (user: { id: string; email: string; type: 'customer' | 'instructor' }): string => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            type: user.type,
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    )
}

/**
 * Verify JWT token
 */
export const verifyToken = (token: string): any => {
    return jwt.verify(token, JWT_SECRET)
}

/**
 * Async function to verify instructor authentication (for use in routes)
 */
export const verifyInstructorAuth = async (req: AuthenticatedRequest): Promise<{ isAuthenticated: boolean, user?: any }> => {
    try {
        const token = extractToken(req)
        if (!token) {
            return { isAuthenticated: false }
        }

        const decoded = jwt.verify(token, JWT_SECRET) as any
        if (decoded.type !== 'instructor') {
            return { isAuthenticated: false }
        }

        const user = {
            id: decoded.user_id || decoded.id,
            email: decoded.email,
            type: 'instructor',
            user_type: 'instructor',
            first_name: decoded.first_name,
            last_name: decoded.last_name,
        }

        req.user = user
        return { isAuthenticated: true, user }
    } catch (error) {
        console.error("Instructor authentication error:", error)
        return { isAuthenticated: false }
    }
}
