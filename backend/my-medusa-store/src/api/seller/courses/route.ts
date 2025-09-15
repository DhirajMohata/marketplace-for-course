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
        // Apply authentication middleware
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

        console.log("Authenticated user:", authReq.user)
        console.log("Looking for courses with instructor_id:", authReq.user!.id)

        // Get courses for this instructor
        const [courses, count] = await service.getCoursesByInstructor({
            instructor_id: authReq.user!.id
        })

        console.log("Found courses:", courses.length, "courses")

        res.status(200).json({
            courses,
            count
        })
    } catch (error: any) {
        console.error("Error fetching courses:", error)
        // Don't send response if authentication already handled it
        if (!res.headersSent) {
            res.status(500).json({
                error: "Failed to fetch courses"
            })
        }
    }
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        // Apply authentication middleware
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

        // Associate course with authenticated instructor
        const courseData = {
            ...req.body,
            instructor_id: authReq.user!.id,
            status: req.body.status || 'published'
        }

        console.log("Creating course with data:", JSON.stringify(courseData, null, 2))

        // Create the course
        const course = await service.createCourse(courseData)

        console.log("Course created successfully:", course?.id)

        res.status(201).json({
            message: "Course created successfully",
            course
        })
    } catch (error: any) {
        console.error("Error creating course:", error)
        console.error("Error details:", {
            message: error.message,
            stack: error.stack,
            name: error.name
        })

        // Don't send response if authentication already handled it
        if (!res.headersSent) {
            const errorMessage = error.message || "Failed to create course"
            res.status(500).json({
                error: errorMessage,
                details: process.env.NODE_ENV === 'development' ? error.message : undefined
            })
        }
    }
}