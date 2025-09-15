import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import CoursesModuleService from "../../../modules/courses/service"
import { COURSES_MODULE } from "../../../modules/courses"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
    const { instructor_id } = req.query as { instructor_id?: string }

    if (!instructor_id) {
        return res.status(400).json({ message: "instructor_id required" })
    }

    // Get instructor's courses
    const [courses, totalCourses] = await service.listCourses({ instructor_id })

    // Get enrollments for instructor's courses
    const courseIds = courses.map((course: any) => course.id)
    const [enrollments, totalEnrollments] = await service.listEnrollmentsByCustomer("")

    // Calculate basic metrics
    const publishedCourses = courses.filter((course: any) => course.status === "published").length
    const draftCourses = courses.filter((course: any) => course.status === "draft").length

    res.json({
        dashboard: {
            totalCourses,
            publishedCourses,
            draftCourses,
            totalEnrollments,
            recentCourses: courses.slice(0, 5),
            // TODO: Add revenue, sales analytics when payment is integrated
        }
    })
}
