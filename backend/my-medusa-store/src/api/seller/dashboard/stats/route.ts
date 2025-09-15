import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { authenticateInstructor, AuthenticatedRequest } from "../../../../middleware/auth"
import CoursesModuleService from "../../../../modules/courses/service"
import { COURSES_MODULE } from "../../../../modules/courses"

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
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
        const instructorId = authReq.user!.id

        const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)

        // Get instructor's courses
        const [courses] = await service.getCoursesByInstructor({
            instructor_id: instructorId
        })

        // Get enrollments for instructor's courses
        const courseIds = courses.map(course => course.id)
        const enrollments = await service.getEnrollments({
            course_id: courseIds
        })

        // Calculate stats
        const totalCourses = courses.length
        const publishedCourses = courses.filter(course => course.status === 'published').length
        const totalStudents = enrollments.length
        const uniqueStudents = new Set(enrollments.map(e => e.customer_id)).size

        // Real revenue calculation from course prices
        const totalRevenue = enrollments.reduce((sum: number, enrollment: any) => {
            const course = courses.find((c: any) => c.id === enrollment.course_id)
            return sum + (course?.price || 0)
        }, 0)

        // Recent activity (real data)
        const recentEnrollments = enrollments
            .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .slice(0, 5)
            .map((enrollment: any) => {
                const course = courses.find((c: any) => c.id === enrollment.course_id)
                return {
                    id: enrollment.id,
                    course_title: course?.title || 'Unknown Course',
                    enrolled_at: enrollment.created_at,
                    customer_id: enrollment.customer_id
                }
            })

        res.status(200).json({
            totalCourses,
            publishedCourses,
            totalStudents: uniqueStudents,
            totalEnrollments: totalStudents,
            totalRevenue,
            averageRating: courses.length > 0
                ? courses.reduce((sum: number, course: any) => sum + (course.rating || 0), 0) / courses.length
                : 0,
            recentEnrollments,
            coursesData: courses.map(course => ({
                id: course.id,
                title: course.title,
                status: course.status,
                price: course.price,
                enrollments: enrollments.filter(e => e.course_id === course.id).length,
                created_at: course.created_at
            }))
        })
    } catch (error: any) {
        console.error("Error fetching dashboard stats:", error)
        // Don't send response if authentication already handled it
        if (!res.headersSent) {
            res.status(500).json({
                error: "Failed to fetch dashboard stats"
            })
        }
    }
}
