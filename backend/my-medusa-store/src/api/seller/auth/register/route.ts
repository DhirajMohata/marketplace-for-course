import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Publishable-Api-Key, x-publishable-api-key')
    res.status(200).end()
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')

    const {
        email,
        password,
        first_name,
        last_name,
        bio
    } = (req.body as {
        email: string
        password: string
        first_name: string
        last_name: string
        bio?: string
    })

    try {
        // Validate required fields
        if (!email || !password || !first_name || !last_name) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        // Create user account first
        const userModuleService = req.scope.resolve(Modules.USER)

        // Check if user already exists
        const existingUsers = await userModuleService.listUsers({ email })
        if (existingUsers.length > 0) {
            return res.status(400).json({
                message: "Instructor with this email already exists"
            })
        }

        // Hash password
        const saltRounds = 12
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        // Create instructor user (auto-approved)
        const user = await userModuleService.createUsers({
            email,
            first_name,
            last_name,
            metadata: {
                password: hashedPassword,
                user_type: "instructor",
                bio: bio || "",
                status: "active"
            }
        })

        // Create JWT token
        const jwtSecret = process.env.JWT_SECRET || "supersecret"
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                type: 'instructor',
                first_name: user.first_name,
                last_name: user.last_name
            },
            jwtSecret,
            { expiresIn: '7d' }
        )

        console.log("🔍 Created instructor with ID:", user.id)
        console.log("🔍 Generated token for:", { id: user.id, email: user.email, type: 'instructor' })

        res.status(201).json({
            message: "Instructor registered successfully! You can now start creating courses.",
            token,
            instructor: {
                id: user.id,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name,
                user_type: "instructor",
                status: "active"
            }
        })
    } catch (error) {
        console.error("Instructor registration error:", error)
        res.status(500).json({ message: "Registration failed" })
    }
}
