import { model } from "@medusajs/framework/utils"

const Course = model.define("course", {
    id: model.id().primaryKey(),
    title: model.text(),
    subtitle: model.text().nullable(),
    slug: model.text(),
    description: model.text().nullable(),
    language: model.text().nullable(),
    level: model.text().nullable(),
    category: model.text().nullable(),
    thumbnail_url: model.text().nullable(),
    promo_video_url: model.text().nullable(),
    status: model.text().default("draft"),
    price: model.number().default(0),
    duration_minutes: model.number().nullable(),
    total_students: model.number().default(0),
    total_revenue: model.number().default(0),
    rating: model.number().nullable(),
    total_ratings: model.number().default(0),
    product_id: model.text().nullable(),
    instructor_id: model.text().nullable(),
})

export default Course


