import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { authenticateInstructor } from "../../../middleware/auth"
import CoursesModuleService from "../../../modules/courses/service"
import { COURSES_MODULE } from "../../../modules/courses"

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-publishable-api-key')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.status(200).end()
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        // Apply authentication middleware  
        await new Promise<void>((resolve, reject) => {
            authenticateInstructor(req as any, res, (err?: any) => {
                if (err) {
                    const statusCode = err.statusCode || 401
                    res.status(statusCode).json({ error: err.message || "Authentication required" })
                    reject(err)
                } else {
                    resolve()
                }
            })
        })

        const authReq = req as any
        const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
        const {
            section_id,
            title,
            type,
            description,
            video_url,
            content_url,
            is_previewable,
            duration_minutes,
            order_index
        } = req.body

        // Verify the section belongs to instructor's course by checking the section first
        const section = await service.retrieveSection(section_id)
        if (section) {
            const course = await service.getCourseById(section.course_id)
            if (!course || course.instructor_id !== authReq.user.id) {
                return res.status(403).json({
                    error: "Access denied to this course"
                })
            }
        }

        const lesson = await service.createLesson({
            section_id,
            title,
            type: type || 'video',
            description,
            video_url,
            content_url,
            is_previewable: is_previewable || false,
            duration_minutes: duration_minutes || 0,
            order_index: order_index || 0
        })

        res.status(201).json({ lesson })
    } catch (error) {
        console.error("Error creating lesson:", error)
        // Don't send response if authentication already handled it
        if (!res.headersSent) {
            res.status(500).json({
                error: "Failed to create lesson"
            })
        }
    }
}
