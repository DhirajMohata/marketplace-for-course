import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import CoursesModuleService from "../../../modules/courses/service"
import { COURSES_MODULE } from "../../../modules/courses"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
    const { q } = req.query as { q?: string }

    const where = q
        ? {
            $or: [
                { title: { $ilike: `%${q}%` } },
                { subtitle: { $ilike: `%${q}%` } },
                { description: { $ilike: `%${q}%` } },
            ],
        }
        : {}

    const courses = await service.getAllCourses(where as any)
    const count = 1
    console.log("Courses:", courses)
    res.json({ courses, count })
}


