import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import CoursesModuleService from "../../../../modules/courses/service"
import { COURSES_MODULE } from "../../../../modules/courses"

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-publishable-api-key')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.status(200).end()
}

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)

    try {
        // Get customer ID from auth middleware
        const customerId = (req as any).customer?.id

        if (!customerId) {
            return res.status(401).json({
                error: "Authentication required"
            })
        }

        // Get enrollments for the customer
        const enrollments = await service.listEnrollments({
            customer_id: customerId
        })

        // Get course details for each enrollment
        const enrollmentsWithCourses = await Promise.all(
            enrollments.map(async (enrollment) => {
                const course = await service.getCourseById(enrollment.course_id)
                return {
                    ...enrollment,
                    course
                }
            })
        )

        res.status(200).json(enrollmentsWithCourses)
    } catch (error) {
        console.error("Error fetching enrollments:", error)
        res.status(500).json({
            error: "Failed to fetch enrollments"
        })
    }
}