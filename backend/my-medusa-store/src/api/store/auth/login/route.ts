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

        // Get customer account using Medusa's customer module
        const customerModuleService = req.scope.resolve(Modules.CUSTOMER)

        // Find customer by email
        const customers = await customerModuleService.listCustomers({ email })
        if (customers.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const customer = customers[0]

        // Verify password
        const storedPassword = customer.metadata?.password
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
        const token = generateToken({ id: customer.id, email: customer.email, type: 'customer' })

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: customer.id,
                email: customer.email,
                type: 'customer',
                first_name: customer.first_name,
                last_name: customer.last_name
            }
        })
    } catch (error) {
        console.error("Customer login error:", error)
        res.status(500).json({ message: "Login failed" })
    }
}