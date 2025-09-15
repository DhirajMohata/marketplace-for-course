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

    const {
        email,
        password,
        first_name,
        last_name
    } = (req.body as {
        email: string
        password: string
        first_name: string
        last_name: string
    })

    try {
        // Validate required fields
        if (!email || !password || !first_name || !last_name) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        // Create customer account using Medusa's customer module
        const customerModuleService = req.scope.resolve(Modules.CUSTOMER)

        // Check if customer already exists
        const existingCustomers = await customerModuleService.listCustomers({ email })
        if (existingCustomers.length > 0) {
            return res.status(400).json({
                message: "Customer with this email already exists"
            })
        }

        // Hash password
        const saltRounds = 12
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        // Create customer
        const customer = await customerModuleService.createCustomers({
            email,
            first_name,
            last_name,
            metadata: {
                password: hashedPassword,
                user_type: "customer"
            }
        })

        // Create JWT token (aligned with middleware expectations)
        const token = generateToken({ id: customer.id, email: customer.email, type: 'customer' })

        res.status(201).json({
            message: "Account created successfully!",
            token,
            user: {
                id: customer.id,
                email: customer.email,
                first_name: customer.first_name,
                last_name: customer.last_name,
            }
        })
    } catch (error) {
        console.error("Customer registration error:", error)
        res.status(500).json({ message: "Registration failed" })
    }
}