import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import jwt from 'jsonwebtoken'
import { generateToken } from '../../../../middleware/auth'
import bcrypt from 'bcryptjs'

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Publishable-Api-Key, x-publishable-api-key')
    res.status(200).end()
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')

    const { email, password } = (req.body as { email: string; password: string })

    try {
        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            })
        }

        // Get user account
        const userModuleService = req.scope.resolve(Modules.USER)

        // Find user by email
        const users = await userModuleService.listUsers({ email })
        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const user = users[0]

        // Check if this is an instructor
        if (!user.metadata?.user_type || user.metadata.user_type !== "instructor") {
            return res.status(401).json({
                message: "This account is not registered as an instructor"
            })
        }

        // Verify password
        const storedPassword = user.metadata.password
        if (typeof storedPassword !== 'string' || !storedPassword) {
            return res.status(401).json({
                message: "Invalid account setup"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, storedPassword)
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        // Create JWT token
        const jwtSecret = process.env.JWT_SECRET || "supersecret"
        const token = generateToken({ id: user.id, email: user.email, type: 'instructor' })

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name,
                user_type: "instructor"
            }
        })
    } catch (error) {
        console.error("Instructor login error:", error)
        res.status(500).json({ message: "Login failed" })
    }
}