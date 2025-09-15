import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-publishable-api-key')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.status(200).end()
}

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        // Get customer ID from auth middleware
        const customerId = (req as any).customer?.id

        if (!customerId) {
            return res.status(401).json({
                error: "Authentication required"
            })
        }

        const customerModuleService = req.scope.resolve(Modules.CUSTOMER)
        const customer = await customerModuleService.retrieveCustomer(customerId)

        if (!customer) {
            return res.status(404).json({
                error: "Customer not found"
            })
        }

        // Return customer profile data
        res.status(200).json({
            id: customer.id,
            email: customer.email,
            first_name: customer.first_name,
            last_name: customer.last_name,
            phone: customer.phone,
            created_at: customer.created_at,
            updated_at: customer.updated_at
        })
    } catch (error) {
        console.error("Error fetching profile:", error)
        res.status(500).json({
            error: "Failed to fetch profile"
        })
    }
}

export async function PUT(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        // Get customer ID from auth middleware
        const customerId = (req as any).customer?.id

        if (!customerId) {
            return res.status(401).json({
                error: "Authentication required"
            })
        }

        const { first_name, last_name, phone } = req.body

        const customerModuleService = req.scope.resolve(Modules.CUSTOMER)
        const updatedCustomer = await customerModuleService.updateCustomers(customerId, {
            first_name,
            last_name,
            phone
        })

        res.status(200).json({
            id: updatedCustomer.id,
            email: updatedCustomer.email,
            first_name: updatedCustomer.first_name,
            last_name: updatedCustomer.last_name,
            phone: updatedCustomer.phone,
            updated_at: updatedCustomer.updated_at
        })
    } catch (error) {
        console.error("Error updating profile:", error)
        res.status(500).json({
            error: "Failed to update profile"
        })
    }
}
