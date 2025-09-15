import { model } from "@medusajs/framework/utils"

const CourseSection = model.define("course_section", {
    id: model.id().primaryKey(),
    course_id: model.text(),
    title: model.text(),
    description: model.text().nullable(),
    order_index: model.number().default(0),
})

export default CourseSection