import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import CoursesModuleService from "../../../../modules/courses/service"
import { COURSES_MODULE } from "../../../../modules/courses"

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    const { customer_id, course_ids } = req.body as {
        customer_id: string
        course_ids: string[]
    }

    if (!customer_id || !Array.isArray(course_ids) || !course_ids.length) {
        return res.status(400).json({ message: "customer_id and course_ids required" })
    }

    // Simulate purchase: directly create enrollments without payment
    const service: CoursesModuleService = req.scope.resolve(COURSES_MODULE)

    const created = [] as any[]
    for (const course_id of course_ids) {
        const enrollment = await service.createEnrollment({
            course_id,
            customer_id,
            status: "active",
            access_started_at: new Date(),
        })
        created.push(enrollment)
    }

    res.status(201).json({ enrollments: created })
}


