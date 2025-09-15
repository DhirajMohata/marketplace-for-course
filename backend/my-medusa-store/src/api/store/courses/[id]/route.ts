import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import CoursesModuleService from "../../../../modules/courses/service"
import { COURSES_MODULE } from "../../../../modules/courses"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
    const course = await service.getCourseById(req.params.id)
    res.json({ course })
}


