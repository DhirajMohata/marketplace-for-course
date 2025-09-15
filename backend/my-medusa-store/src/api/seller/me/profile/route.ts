import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Publishable-Api-Key, x-publishable-api-key')
    res.status(200).end()
}

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')

    try {
        // Get instructor ID from auth middleware
        const instructorId = (req as any).instructor?.id

        if (!instructorId) {
            return res.status(401).json({
                error: "Authentication required"
            })
        }

        // Get real instructor data from the database
        const userModuleService = req.scope.resolve(Modules.USER)
        const instructor = await userModuleService.retrieveUser(instructorId)

        if (!instructor) {
            return res.status(404).json({
                error: "Instructor not found"
            })
        }

        // Return instructor profile data
        res.status(200).json({
            id: instructor.id,
            email: instructor.email,
            first_name: instructor.first_name,
            last_name: instructor.last_name,
            bio: instructor.metadata?.bio || '',
            user_type: instructor.metadata?.user_type || 'instructor',
            status: instructor.metadata?.status || 'active',
            created_at: instructor.created_at,
            updated_at: instructor.updated_at
        })
    } catch (error) {
        console.error("Error fetching instructor profile:", error)
        res.status(500).json({
            error: "Failed to fetch profile"
        })
    }
}

export async function PUT(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        // Get instructor ID from auth middleware
        const instructorId = (req as any).instructor?.id

        if (!instructorId) {
            return res.status(401).json({
                error: "Authentication required"
            })
        }

        const { first_name, last_name, bio } = req.body

        // Update real instructor data in the database
        const userModuleService = req.scope.resolve(Modules.USER)

        // Get current instructor data
        const currentInstructor = await userModuleService.retrieveUser(instructorId)
        if (!currentInstructor) {
            return res.status(404).json({
                error: "Instructor not found"
            })
        }

        // Update instructor
        const updatedInstructor = await userModuleService.updateUsers(instructorId, {
            first_name: first_name || currentInstructor.first_name,
            last_name: last_name || currentInstructor.last_name,
            metadata: {
                ...currentInstructor.metadata,
                bio: bio !== undefined ? bio : currentInstructor.metadata?.bio
            }
        })

        res.status(200).json({
            id: updatedInstructor.id,
            email: updatedInstructor.email,
            first_name: updatedInstructor.first_name,
            last_name: updatedInstructor.last_name,
            bio: updatedInstructor.metadata?.bio || '',
            user_type: updatedInstructor.metadata?.user_type || 'instructor',
            status: updatedInstructor.metadata?.status || 'active',
            updated_at: updatedInstructor.updated_at
        })
    } catch (error) {
        console.error("Error updating instructor profile:", error)
        res.status(500).json({
            error: "Failed to update profile"
        })
    }
}
