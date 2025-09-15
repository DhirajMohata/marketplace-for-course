import { model } from "@medusajs/framework/utils"

const CourseLesson = model.define("course_lesson", {
    id: model.id().primaryKey(),
    section_id: model.text(),
    title: model.text(),
    type: model.text().default("video"), // video, article, quiz
    description: model.text().nullable(),
    video_url: model.text().nullable(),
    content_url: model.text().nullable(),
    is_previewable: model.boolean().default(false),
    duration_minutes: model.number().nullable(),
    order_index: model.number().default(0),
})

export default CourseLesson