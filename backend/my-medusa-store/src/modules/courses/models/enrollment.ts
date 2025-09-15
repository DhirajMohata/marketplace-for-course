import { model } from "@medusajs/framework/utils"

const Enrollment = model.define("enrollment", {
    id: model.id().primaryKey(),
    course_id: model.text(),
    customer_id: model.text(),
    order_id: model.text().nullable(),
    status: model.text().default("active"),
    access_started_at: model.dateTime().nullable(),
    progress: model.number().default(0),
    enrolled_at: model.dateTime().default("now"),
})

export default Enrollment


