import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { authenticateInstructor, AuthenticatedRequest } from "../../../middleware/auth"
import CoursesModuleService from "../../../modules/courses/service"
import { COURSES_MODULE } from "../../../modules/courses"

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Publishable-Api-Key, x-publishable-api-key')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.status(200).end()
}

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        await new Promise<void>((resolve, reject) => {
            authenticateInstructor(req as AuthenticatedRequest, res, (err?: any) => {
                if (err) {
                    const statusCode = err.statusCode || 401
                    res.status(statusCode).json({ message: err.message })
                    reject(err)
                } else {
                    resolve()
                }
            })
        })

        const authReq = req as AuthenticatedRequest
        const { course_id } = req.query as { course_id?: string }
        if (!course_id) {
            return res.status(400).json({ message: "course_id is required" })
        }

        const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)

        // Verify ownership
        const course = await service.getCourseById(course_id)
        if (!course || course.instructor_id !== authReq.user!.id) {
            return res.status(403).json({ message: "Access denied to this course" })
        }

        const sections = await service.getSectionsByCourse(course_id)
        res.status(200).json({ sections })
    } catch (error: any) {
        console.error("Error listing sections:", error)
        if (!res.headersSent) {
            res.status(500).json({ error: "Failed to list sections" })
        }
    }
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        await new Promise<void>((resolve, reject) => {
            authenticateInstructor(req as AuthenticatedRequest, res, (err?: any) => {
                if (err) {
                    const statusCode = err.statusCode || 401
                    res.status(statusCode).json({ message: err.message })
                    reject(err)
                } else {
                    resolve()
                }
            })
        })

        const authReq = req as AuthenticatedRequest
        const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
        const { course_id, title, description, order_index } = (req.body as {
            course_id: string
            title: string
            description?: string
            order_index?: number
        })

        if (!course_id || !title) {
            return res.status(400).json({ message: "course_id and title are required" })
        }

        // Verify ownership
        const course = await service.getCourseById(course_id)
        if (!course || course.instructor_id !== authReq.user!.id) {
            return res.status(403).json({ message: "Access denied to this course" })
        }

        const section = await service.createSection({
            course_id,
            title,
            description,
            order_index: order_index || 0,
        })

        res.status(201).json({ section })
    } catch (error: any) {
        console.error("Error creating section:", error)
        if (!res.headersSent) {
            res.status(500).json({ error: "Failed to create section" })
        }
    }
}

//
