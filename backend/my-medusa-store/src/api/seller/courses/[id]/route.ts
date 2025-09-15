import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import CoursesModuleService from "../../../../modules/courses/service"
import { COURSES_MODULE } from "../../../../modules/courses"

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Publishable-Api-Key, x-publishable-api-key')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.status(200).end()
}

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
    const course = await service.getCourseById(req.params.id)
    res.json({ course })
}

export async function PUT(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
    const course = await service.updateCourse(req.params.id, req.body)
    res.json({ course })
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)
    await service.deleteCourse(req.params.id)
    res.status(200).json({ message: "Course deleted successfully" })
}
